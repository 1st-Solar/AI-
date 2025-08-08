from pymongo.mongo_client import MongoClient
from pymongo.server_api import ServerApi

# REPLACE THESE WITH YOUR REAL VALUES
username = "vusimahlangu476"  # Your MongoDB username
password = "Acerpcva12"       # Your real password (no < > symbols)
db_name = "aviator"           # The database you want to use

# Create the connection string (password gets auto-encoded)
uri = f"mongodb+srv://{username}:{password}@cluster0.thtywuj.mongodb.net/{db_name}?retryWrites=true&w=majority"

# Connect to MongoDB
client = MongoClient(uri, server_api=ServerApi('1'))

# Test the connection
try:
    client.admin.command('ping')
    print("✅ Success! Connected to MongoDB Atlas")
    
    # Create a test collection if database is empty
    db = client[db_name]
    if db_name not in client.list_database_names():
        db.test.insert_one({"message": "First document!"})
        print(f"Created database '{db_name}' with a test collection")
    
except Exception as e:
    print(f"❌ Connection failed: {e}")
