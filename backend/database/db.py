from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

# For MongoDB alternative (uncomment and install pymongo):
# from pymongo import MongoClient
# def get_mongo_db():
#     client = MongoClient('mongodb://localhost:27017/')
#     return client['legal_cases'] 