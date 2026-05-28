from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

MONGO_URI = "mongodb://localhost:27017"

client = MongoClient(MONGO_URI)

try:
    client.admin.command('ping')
    print("MongoDB Connected Successfully ✅")
except Exception as e:
    print(e)

db = client["codepulse"]