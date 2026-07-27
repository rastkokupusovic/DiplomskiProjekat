from uuid import UUID
import uuid
from fastapi import HTTPException
from datetime import datetime

async def create_review_to_book(user_id:UUID,description:str,rate:float,book_id:UUID,session):
    r_id=str(uuid.uuid4())
    b_id = str(book_id)
    time_of_post= datetime.now().astimezone()
    if rate < 0 or rate > 10:
        raise HTTPException(400, "Rate need to be between 0 and 10")
    
    valid = await session.run(
        """
           MATCH (u:User{id:$user_id})-[:CONNECTION{status:"done"}]->(b:Book{id:$book_id})
           RETURN u
        """,
        user_id = str(user_id),
        book_id = b_id
    )
    valid_r=await valid.single()

    if valid_r is None:
        raise HTTPException(400,"Before rating book you need to done reading")
  
    valid2=await session.run(
        """
            MATCH(u:User{id:$user_id})-[:CREATED_REVIEW]->(r)-[:REVIEW_TO_BOOK]->(b:Book{id:$book_id})
            RETURN u,b    
        """,
        user_id = str(user_id),
        book_id = str(book_id)
   )
    valid2_r=await valid2.single()

    if valid2_r is not None:
        raise HTTPException(400,"You cant review same book more than one time")
    if len(description)<200:
        raise HTTPException(400,"You need to have minimum 200 chars")
    result = await session.run(
        """
        MATCH(u:User{id:$user_id})
        CREATE(r:Review{id:$id,description:$description,rate:$rate,time_of_post:$time_of_post})
        WITH u,r
        MATCH(b:Book{id:$book_id})
        MERGE (u)-[:CREATED_REVIEW]->(r)-[:REVIEW_TO_BOOK]->(b)
        WITH u,r,b
        MATCH(b)<-[:REVIEW_TO_BOOK]-(r2:Review)
        WITH u,r,b,avg(r2.rate) as average
        SET b.average_rating = average
        RETURN u.username as username,r.description as description,r.rate as rate,b.name as name

        """,
        user_id=str(user_id),
        id=r_id,
        description=description,
        time_of_post=time_of_post.isoformat(),
        rate=rate,
        book_id=str(book_id),
        
    
    )
    
    record = await result.single()
    return dict(record) 
    
async def get_reviews_by_book(book_id:UUID,session):
        
        result =await session.run(
              """
                MATCH (u:User)-[:CREATED_REVIEW]->(r:Review)-[:REVIEW_TO_BOOK]->(b:Book{id:$book_id})
                RETURN u.photo as photo,r.time_of_post as time_of_post, u.id as user_id, u.username as username,r.rate as rate,r.description as description,b.name as name,b.id as id

              """,
              book_id=str(book_id)
 
        )
        list_of_reviews=[]
        
        record = await result.data()

        if not record:
            return []
        
        for r in record:
             list_of_reviews.append({
                  "username":r["username"],
                  "photo":r["photo"],
                  "time_of_post":r["time_of_post"],
                  "user_id":r["user_id"],
                  "rate":r["rate"],
                   "description":r["description"],
                    "id":r["id"],
                    "name":r["name"]
             })
        return list_of_reviews
async def get_reviews_by_user_for_one_book(user_id:UUID,book_id:UUID,session):
            result= await session.run(
                  """
                  MATCH(u:User{id:$user_id})-[CREATED_REVIEW]-(r:Review)-[:REVIEW_TO_BOOK]->(b:Book{id:$book_id})
                    RETURN u.username as username,r.rate as rate,r.description as description,b.name as name,r.id as review_id,b.id as book_id

                  """,
                  user_id=str(user_id),
                  book_id=str(book_id)
            )
            if result is None:
                  return None
            record=await result.single()
            return {
                  'username':record['username'],
                  'rate':record['rate'],
                  'description':record['description'],
                  'name':record['name'],
                  'review_id':record['review_id'],
                  'book_id':record['book_id']
             }

async def get_reviews_by_user(user_id:UUID,session):
        result =await session.run(
              """
                MATCH (u:User{id:$user_id})-[:CREATED_REVIEW]->(r:Review)-[:REVIEW_TO_BOOK]->(b:Book)
                RETURN u.username as username,r.rate as rate,r.description as description,b.name as name,r.id as review_id,b.id as book_id

              """,
              user_id=str(user_id)
 
        )
       
        lista_review=[]
        async for r in result:
             lista_review.append({
                  'username':r['username'],
                  'rate':r['rate'],
                  'description':r['description'],
                  'name':r['name'],
                  'review_id':r['review_id'],
                  'book_id':r['book_id']
             })
        
        return lista_review
async def getReviewByRate(rate:float | None,bookId:UUID,session):
        result = await session.run(

              """
              MATCH (u:User)-[:CREATED_REVIEW]->(r:Review)-[:REVIEW_TO_BOOK]->(b:Book{id:$bookId})
              WHERE r.rate = $rate
              RETURN u.username as username,
                     r.rate as rate,
                     r.description as description,
                     b.name as name,
                     r.id as review_id,
                     b.id as book_id,
                     r.time_of_post as time_of_post


              """,
              rate=rate,
              bookId=str(bookId)
        )
        lista_review=[]
        async for r in result:
              lista_review.append({
                    "username":r['username'],
                    "rate":r['rate'],
                    "description":r['description'],
                    "name":r['name'],
                    "review_id":r['review_id'],
                    "book_id":r['book_id'],
                    "time_of_post":r['time_of_post']
              })
        return lista_review
      