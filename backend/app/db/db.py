import os
from neo4j import AsyncGraphDatabase
from dotenv import load_dotenv
import boto3
load_dotenv()

URI = os.getenv("NEO4J_URI")
USER = os.getenv("NEO4J_USER")
PASSWORD = os.getenv("NEO4J_PASSWORD")

URI_MINIO=os.getenv("MINIO_URI")

s3 = boto3.client(
    "s3",
    endpoint_url=os.getenv("MINIO_URI"),
    aws_access_key_id=os.getenv("MINIO_ROOT_USER"),
    aws_secret_access_key=os.getenv("MINIO_ROOT_PASSWORD")
)


def download(filename):
    import io
    fileobj = io.BytesIO()
    s3.download_fileobj("fotografije", filename, fileobj)
    fileobj.seek(0)
    return fileobj
class Neo4jDB:
    def __init__(self):
        self.driver = AsyncGraphDatabase.driver(URI, auth=(USER, PASSWORD))
    print("URI:", URI)
    print("USER:", USER)
    print("PASS:", PASSWORD)
    async def close(self):
        await self.driver.close()

    async def session(self):
        return self.driver.session()
   
    async def get_session(self):
        async with self.driver.session() as session:
            yield session
db = Neo4jDB()
