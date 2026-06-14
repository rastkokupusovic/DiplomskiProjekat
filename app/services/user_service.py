from app.db.db import db
from datetime import date,datetime
from app.models.role import Role

from app.auth.auth import hash_password,verify_password
async def registration(first_name:str,last_name:str,username:str,gmail:str,
                       birth_date:date,role:Role,password:str,
                       photo:str,bio:str,is_active:bool,session):
            
            hash=hash_password(password)
            joining_date = datetime.utcnow()    

            result = await session.run(
                    """CREATE (u:User {id: randomUUID(),first_name:$first_name,last_name:$last_name,username:$username,gmail:$gmail,birth_date:$birth_date,role:$role,password:$password,photo:$photo,bio:$bio,joining_date:$joining_date,is_active:$is_active})
                    RETURN u"""
                    ,
                    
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


