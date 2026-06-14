import os
from neo4j import AsyncGraphDatabase
from dotenv import load_dotenv

load_dotenv()

URI = os.getenv("NEO4J_URI")
USER = os.getenv("NEO4J_USER")
PASSWORD = os.getenv("NEO4J_PASSWORD")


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