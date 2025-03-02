import re
from collections import Counter
from flask import Flask, request, jsonify
from flask_cors import CORS
from backend.python.db import get_db_connection
# Define subject-wise keywords
subject_keywords = {
    "Mathematics": {"addition", "subtraction", "multiplication", "division", "algebra", "geometry", "trigonometry",
                    "calculus", "equations", "probability", "statistics", "ratio", "proportion", "functions",
                    "derivatives", "integration", "polynomial", "logarithm", "matrices", "vectors"},
    
    "English": {"grammar", "vocabulary", "literature", "poetry", "prose", "comprehension", "essay", "synonyms",
                "antonyms", "sentence", "verb", "noun", "adjective", "adverb", "pronoun", "conjunction",
                "preposition", "punctuation", "idioms", "metaphors", "similes"},
    
    "Science": {"physics", "chemistry", "biology", "atoms", "molecules", "gravity", "force", "motion", "energy",
                "thermodynamics", "ecosystem", "genetics", "evolution", "photosynthesis", "chemical reaction",
                "organic", "inorganic", "experiment", "hypothesis", "DNA", "cells"},
    
    "Social Science": {"history", "geography", "civics", "economics", "democracy", "constitution", "revolution",
                       "ancient", "government", "politics", "culture", "trade", "colonization", "industrialization",
                       "war", "society", "citizenship", "rights", "laws", "urbanization"}
}

app = Flask(__name__)
CORS(app)  # Enable CORS

# Function to clean and tokenize text
def preprocess_text(text):
    text = text.lower()
    text = re.sub(r'[^a-z\s]', '', text)  # Remove punctuation and special characters
    words = text.split()
    return words

# Function to categorize text based on keyword matches
def categorize_text(text):
    words = preprocess_text(text)
    word_counts = Counter(words)

    subject_scores = {
        subject: sum(word_counts[word] for word in keywords if word in word_counts)
        for subject, keywords in subject_keywords.items()
    }

    best_match = max(subject_scores, key=subject_scores.get)
    return best_match, subject_scores

# API to receive and process a text file
@app.route("/categorize-file/", methods=["POST"])
def process_file():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]
    user = request.form.get("user")
    email = request.form.get("email")
    aadhar = request.form.get("aadhar")
    print(aadhar)
    text = file.read().decode("utf-8")

    category, scores = categorize_text(text)

    # return jsonify({"category": category, "scores": scores})

    db = get_db_connection()
    cursor = db.cursor()

    try:
        # Insert into database
        cursor.execute("INSERT INTO user_reg (aadhar,user_name, email) VALUES (%s,%s,%s)", (aadhar,user,email))
        db.commit()

        # Retrieve the serial number (s.no) of the newly inserted user
        cursor.execute("SELECT petition_no FROM user_reg WHERE user_name = %s ORDER BY petition_no DESC LIMIT 1", (user,))
        result = cursor.fetchone()
        petition_number = result[0] if result else None

        return jsonify({
            "message": "File received and user stored",
            "file_name": file.filename,
            "user": user,
            "petition_number": petition_number,
            "category": category,
            "scores": scores
        })

    except Exception as e:
        db.rollback()
        return jsonify({"error": str(e)}), 500

    finally:
        cursor.close()
        db.close()  # Always close the database connection


if __name__ == "__main__":
    app.run(debug=True)
