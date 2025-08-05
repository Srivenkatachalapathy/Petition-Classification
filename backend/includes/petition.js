const pool = require("../config/db.js");
const fs = require("fs").promises; // Using promises for async renaming
// const { access, constants } = require('fs/promises');

const path = require("path");
const tf = require("@tensorflow/tfjs"); // Import TensorFlow.js
const { NlpManager } = require("node-nlp");
// const { off } = require("process");

const manager = new NlpManager({ languages: ["en"] });

const datasetPath = path.join(
  __dirname,
  "data",
  "petition_dataset_with_priority.json"
);
const filePath = path.join(__dirname,'..', 'model.nlp');
let dataset = [];

(async () => {
  // await loadDataset();
  model = await trainModel();
})();

async function loadDataset() {
  try {
    console.log("Reading dataset...");
    const data = await fs.readFile(datasetPath, "utf8");
    dataset = JSON.parse(data);
    console.log("Dataset loaded:");
  } catch (err) {
    console.error("Error loading dataset:", err);
  }
}
(async () => {
  try {
    await access(filePath); // Check if file exists
    
    console.log("Loading trained model...");
    await manager.load(filePath);
  } catch {
    console.log("Training new model...");
    console.log(filePath);
    await loadDataset();
    // manager.addDocument('en', 'Illegal encroachment on government land requesting immediate action.', 'petition.land_management');
    // manager.addDocument('en', 'Government land encroachment, legal action needed.', 'petition.land_management');
    // console.log(dataset);
    dataset.forEach((entry) => {
      if (!entry.PetitionText || !entry.Department) {
        console.log("Skipping invalid entry:", entry);
        return;
      }

      const category = `${entry.Department.toLowerCase().replace(/\s+/g, "_")}`;
      console.log(`Adding document: ${entry.PetitionText} -> ${category}`);

      manager.addDocument("en", entry.PetitionText, category);
    });
    await manager.train();
    await manager.save();
  }
})();

// async function trainModel() {
//   const X = tf.tensor2d(
//     dataset.map((entry) => [entry.UrgencyFactor, entry.ImportanceFactor]),
//     [dataset.length, 2]
//   );
//   const y = tf.tensor2d(
//     dataset.map((entry) => [entry.PriorityScore]),
//     [dataset.length, 1]
//   );

//   const model = tf.sequential();
//   model.add(tf.layers.dense({ units: 1, inputShape: [2] }));
//   // model.compile({ optimizer: "sgd", loss: "meanSquaredError" });
//   model.compile({ optimizer: "adam", loss: "meanSquaredError" });


//   await model.fit(X, y, { epochs: 100 });
//   return model;
// }

async function trainModel() {
  // Normalize inputs to improve stability
  const maxUrgency = Math.max(...dataset.map((d) => d.UrgencyFactor));
  const maxImportance = Math.max(...dataset.map((d) => d.ImportanceFactor));
  
  const normalizedDataset = dataset.map((d) => ({
    UrgencyFactor: d.UrgencyFactor / maxUrgency,
    ImportanceFactor: d.ImportanceFactor / maxImportance,
    PriorityScore: d.PriorityScore, // Normalize if needed
  }));

  const X = tf.tensor2d(
    normalizedDataset.map((entry) => [entry.UrgencyFactor, entry.ImportanceFactor]),
    [normalizedDataset.length, 2]
  );
  const y = tf.tensor2d(
    normalizedDataset.map((entry) => [entry.PriorityScore]),
    [normalizedDataset.length, 1]
  );

  const model = tf.sequential();
  model.add(tf.layers.dense({ units: 8, inputShape: [2], activation: "relu" })); // Hidden layer
  model.add(tf.layers.dense({ units: 1, activation: "relu" })); // Output layer

  model.compile({ optimizer: "adam", loss: "meanSquaredError" });

  await model.fit(X, y, { epochs: 100 });
  return model;
}

let model = null;

async function classifyPetition(text) {
  // console.log("hi");
  const response = await manager.process("en", text);
  console.log(response);
  let bestMatch = dataset.find((entry) => entry.Department === response.intent);
  console.log(bestMatch);
  const weights = await model.getWeights()[0].array();
  console.log("Model Weights:", weights);


  if (bestMatch && model) {
    const prediction = model.predict(
      tf.tensor2d(
        [[bestMatch.UrgencyFactor, bestMatch.ImportanceFactor]],
        [1, 2]
      )
    );
    console.log("Predicted Priority:", (await prediction.array())[0][0]);
    const predictedPriority = (await prediction.array())[0][0];
    return {
      Department: bestMatch.Department,
      // PriorityScore: Math.round(predictedPriority),
      PriorityScore: predictedPriority,
    };
  }
  return { Department: "Unknown", PriorityScore: 0 };
}

const fetchLastId = async () => {
  const fet = `SELECT COUNT(petition_number) AS count FROM petition;`;
  try {
    const [rows] = await pool.query(fet);
    const lastId = rows[0]["count"];
    console.log("Last ID:", lastId);
    const year = new Date().getFullYear();
    // const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
    // const date = new Date().getDate().toString().padStart(2, '0');
    // return `${year}${month}${date}${String(lastId + 1).padStart(4, "0")}`;
    return `${year}PET${String(lastId + 1).padStart(3, "0")}`;
  } catch (error) {
    console.error("Error in fetching last number:", error);
    return null;
  }
};

const petition = async (req, res) => {
  const newPetitionNumber = await fetchLastId();
  // console.log("Body:", req.body);
  const {
    petitioners_name,
    emailid,
    aadhar,
    phone,
    address,
    taluk,
    city,
    district,
    pincode,
  } = req.body;
  const file = req.file;
  console.log(newPetitionNumber);
  // console.log(file);

  try {
    if (!newPetitionNumber) {
      return res
        .status(500)
        .json({ error: "Failed to generate petition number" });
    }
    const oldPath = path.join(__dirname, "uploads", req.file.filename);
    const fileExtension = path.extname(req.file.originalname);
    const newFilename = `${newPetitionNumber}${fileExtension}`;
    const newPath = path.join(__dirname, "uploads", newFilename);
    // console.log(oldPath);

    try {
      await fs.stat(oldPath);
      await fs.rename(oldPath, newPath);
      // console.log(`File renamed to ${newFilename}`);
    } catch (error) {
      console.error(`Error renaming file: ${error.message}`);
    }

    const sql = `INSERT INTO petition (petition_number, petitioners_name, aadhar, email, phone, address, taluk, city, district, pincode) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`;
    const [result] = await pool.query(sql, [
      newPetitionNumber,
      petitioners_name,
      aadhar,
      emailid,
      phone,
      address,
      taluk,
      city,
      district,
      pincode,
    ]);

    console.log(newPath);
    try {
      const data = await fs.readFile(newPath, "utf8");
      // console.log("File content read successfully.");
      const classification = await classifyPetition(data);
      let officer_id;
      console.log(classification);
      if(classification.Department == "land_management"){
        officer_id = 'LM1';
      }else if(classification.Department == "revenue"){
        officer_id = 'R1';
      }else if(classification.Department == 'welfare'){
        officer_id = 'W1';
      }



      const sql1 = `INSERT INTO allotment (petition_number, officer_id, petition_status, priority) VALUES (?, ?, ?, ?);`;
    const [result1] = await pool.query(sql1, [
      newPetitionNumber,
      officer_id,
      "P",
      classification.PriorityScore,
    ]);

      res.json({
        petition_number: newPetitionNumber,
        Department: classification.Department,
        PriorityScore: classification.PriorityScore,
      });
    } catch (err) {
      console.error("Error reading file:", err);
      return res.status(500).json({ error: "Error reading file" });
    }
  } catch (error) {
    console.error("Error in inserting the data:", error);
    res.status(500).json({ error: "Error in inserting the data" });
  }
};

module.exports = { petition };
