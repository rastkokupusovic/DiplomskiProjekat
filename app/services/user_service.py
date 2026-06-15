from app.db.db import db
from datetime import date,datetime
from app.models.role import Role
from app.models.book_status import BookStatus
from uuid import UUID
from app.auth.auth import hash_password,verify_password
async def registration(id:UUID,first_name:str,last_name:str,username:str,gmail:str,
                       birth_date:date,role:Role,password:str,
                       photo:str,bio:str,is_active:bool,session):
            
            hash=hash_password(password)
            joining_date = datetime.utcnow()    

            result = await session.run(
                    """CREATE (u:User {id:$id,first_name:$first_name,last_name:$last_name,username:$username,gmail:$gmail,birth_date:$birth_date,role:$role,password:$password,photo:$photo,bio:$bio,joining_date:$joining_date,is_active:$is_active})
                    RETURN u"""
                    ,
                    id=id,
                    first_name=first_name,
                    last_name=last_name,
                    username=username,
                    gmail=gmail,
                    birth_date=birth_date,
                    role=role, 
                    password=hash,
                    photo=photo,
                    bio=bio,
                    joining_date=joining_date,
                    is_active=is_active

            )
            record=await result.single()
            user=record['u']
            return dict(user)

async def get_users(session):
                result = await session.run(
                        """
                        MATCH(u:User)
                        RETURN u.username  as user
                        """
                )
                return  [r['user'] async for r in result]


async def authenticate(username:str,password: str,session):
    
        result  = await session.run(
            "MATCH(u:User {username:$username}) RETURN u.id  as id,u.password as password,u.role as role",
             username = username
        )
        record  = await result.single()
       
        if not record:
             return None
        if not verify_password(password,record["password"]):
             return None
 
        return {
                "id":record['id'],
                "role":record["role"]
        }
async def start_following(id1:UUID,id2:UUID,session):
        result = await session.run(
                """
                MATCH(a:User {id:$id1})
                MATCH(b:User {id:$id2})
                MERGE(a)-[:FOLLOWING]->(b)
                RETURN a.username as a,b.username as b
                """,
                id1=id1,
                id2=id2
        )
        record = await result.single()

        if not record:
                return None
        
        return {
                "user1":record["a"],
                "user2":record["b"]
        }
async def get_details(id:UUID,session):
        result = await session.run (
                """
                MATCH(u:User{id:$id})
                RETURN u.first_name as first_name,u.last_name as last_name,u.username as username,u.gmail as gmail,u.birth_date as birth_date,u.photo as photo,u.bio as bio
                """,
                id=id
        
        )
        record  = await result.single()
        if not record:
                return None

        return {
        "first_name": record["first_name"],
        "last_name": record["last_name"],
        "username": record["username"],
        "gmail": record["gmail"],
        "birth_date": record["birth_date"],
        "photo": record["photo"],
        "bio": record["bio"],
    }
async def edit_details(details,current_user,session):
        result = await session.run(
                """
                MATCH (u:User {id:$id}) 
                SET u.first_name = $first_name,
                u.last_name = $last_name,
                u.username=$username,
                u.gmail = $gmail,
                u.birth_date = $birth_date,
                u.photo = $photo,
                u.bio = $bio
                RETURN u.first_name as first_name,u.last_name as last_name,u.username as username,u.gmail as gmail,u.birth_date as birth_date,u.photo as photo,u.bio as bio
                """,
                id=current_user,
                first_name = details.first_name,
                last_name = details.last_name,
                username = details.username,
                gmail = details.gmail,
                birth_date= details.birth_date,
                photo= details.photo,
                bio = details.bio
        )
        record = await result.single()

        return {
        "first_name": record["first_name"],
        "last_name": record["last_name"],
        "username": record["username"],
        "gmail": record["gmail"],
        "birth_date": record["birth_date"],
        "photo": record["photo"],
        "bio": record["bio"],
    }

async def stop_following(id1:UUID,id2:UUID,session):
        result = await session.run(
                """
                MATCH (u:User{id:$id1})-[r:FOLLOWING]-(u2:User{id:$id2})
                DELETE r
                """,
                id1=id1,
                id2=id2
        )
        return {"deleted"}

async def number_of_following(username,session):
        result = await session.run(
                """
                MATCH (u:User{username:$username})-[ :FOLLOWING]->( uk:User)
                RETURN count(*)
                """,
                username=username

        )
        record=await result.single()

        return record
async def number_of_followers(username,session):
        result = await session.run(
                """
                MATCH (u:User)-[ :FOLLOWING]->( uk:User{username:$username})
                RETURN count(*)
                """,
                username=username

        )
        record=await result.single()

        return record
async def connection_with_book(id:UUID,book_id:UUID,status:BookStatus,session):
        result = await session.run(
                """
                MATCH (u:User{id:$id})
                MATCH (b:Book{id:$book_id})
                MERGE (u)-[r:CONNECTION]->(b)
                SET r.status = $status
                RETURN u.username as username, b.name as name
                """,
                id=str(id),
                book_id=str(book_id),
                status=status.value

        
        )
          
        record = await result.single()
        if not record:
                return None

        return {
                "user":record['username'],
                "book":record["name"]
        }
async def status_of_books(username:str,session):
       
        result = await session.run(
                """
                MATCH(u:User{username:$username})-[r:CONNECTION]->(b:Book)
                RETURN r.status as status,collect(b.name) as books,count(b) as number
                """,
                username=username
        )
        record = await result.values()
        dikt={}
        for r in record:
                dikt[r[0]]={
                       "books": r[1],
                        "number":r[2]
                }

        return dikt