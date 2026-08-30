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
        CREATE(r:Review{id:$id,description:$description,rate:$rate,time_of_post:$time_of_post,edited_at:null})
        WITH u,r
        MATCH(b:Book{id:$book_id})
        MERGE (u)-[:CREATED_REVIEW]->(r)-[:REVIEW_TO_BOOK]->(b)
        WITH u,r,b
        MATCH(b)<-[:REVIEW_TO_BOOK]-(r2:Review)
        WITH u,r,b,avg(r2.rate) as average
        SET b.average_rating = average
        RETURN u.username as username,r.description as description,r.rate as rate,b.name as name,r.edited_at as edited_at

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
async def editReview(user_id:UUID,review_id:UUID,rate:float,description:str,session):
        edited_at=datetime.now().astimezone().isoformat()
        if rate < 0 or rate > 10:
                raise HTTPException(400, "Rate need to be between 0 and 10")

        if len(description)<200:
                raise HTTPException(400,"You need to have minimum 200 chars")
        result = await session.run(
            """
            MATCH(r:Review{id:$review_id})
            SET r.description = $description,
            r.rate=$rate,
            r.edited_at=$edited_at

            WITH r 
            MATCH(r)-[:REVIEW_TO_BOOK]->(b:Book)
            MATCH(b)<-[:REVIEW_TO_BOOK]-(r2:Review)

            WITH r,b,avg(r2.rate) as average
            SET b.average_rating=average

            RETURN r.id as id,r.description as description,r.rate as rate,b.average_rating AS average_rating,r.time_of_posting as time_of_posting,r.edited_at as edited_at
            """,
            user_id=str(user_id),
            review_id=str(review_id),
            edited_at=edited_at,
            description=description,
            rate=rate
      )
        record=await result.single()
        return {
              'id':record['id'],
              'description':record['description'],
              'rate':record['rate'],
              'average_rating':record['average_rating'],
              'time_of_posting':record['time_of_posting'],
              'edited_at':record['edited_at']
        }
async def get_reviews_by_book(book_id:UUID,session):
        
        result =await session.run(
              """
                MATCH (u:User)-[:CREATED_REVIEW]->(r:Review)-[:REVIEW_TO_BOOK]->(b:Book{id:$book_id})
                WITH u,r,b,r.edited_at IS NOT NULL as isEdited
                
                
                RETURN u.photo as photo,r.time_of_post as time_of_post, u.id as user_id, u.username as username,r.rate as rate,r.description as description,b.name as name,b.id as book_id,r.id as id,isEdited,r.edited_at as edited_at,u.is_active as is_active

              """,
              book_id=str(book_id)
 
        )
        list_of_reviews=[]
        
        record = await result.data()
        
        if not record:
            return []
        
        for r in record:
            photo_user=None
            if r['photo']==None:
             photo_user=None
            else:
                photo_user=f"http://localhost:9000/fotografije/{r['photo']}"
            list_of_reviews.append({
                   "review_id":r["id"],
                  "username":r["username"],
                  "photo":photo_user,
                  "time_of_post":r["time_of_post"],
                  "user_id":r["user_id"],
                  "rate":r["rate"],
                   "description":r["description"],
                    "book_id":r["book_id"],
                    "name":r["name"],
                    "isEdited":r["isEdited"],
                    "edited_at":r["edited_at"],
                    "is_active":r['is_active']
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
                RETURN u.id as user_id,u.username as username,u.photo as photo,r.rate as rate,r.description as description,b.name as name,r.id as review_id,b.id as book_id

              """,
              user_id=str(user_id)
 
        )
       
        lista_review=[]
        async for r in result:
                photo_user=None
                if r['photo']==None:
                          photo_user=None
                else:
                    photo_user=f"http://localhost:9000/fotografije/{r['photo']}"
                lista_review.append({
                  'username':r['username'],
                  'user_id':r['user_id'],
                  "photo":photo_user,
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
              WHERE $rate IS NULL or r.rate = $rate
              RETURN u.username as username,
                     u.photo as photo,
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
            photo=None
            if r['photo']==None:
                photo=r['photo']
            else:
                photo=f"http://localhost:9000/fotografije/{r['photo']}"                
            lista_review.append({
                    "username":r['username'],
                    "rate":r['rate'],
                    "description":r['description'],
                    "name":r['name'],
                    "review_id":r['review_id'],
                    "book_id":r['book_id'],
                    "photo":photo,
                    "time_of_post":r['time_of_post']
              })
        return lista_review
async def getCountOfReviews(session):
    result = await session.run(
        """
        MATCH(r:Review)
        RETURN count(distinct r.id) as number_of_reviews        
        """

            
    )
    record=await result.single()
    return record['number_of_reviews']

async def get_reviews_by_id(review_id:UUID,session):
        result =await session.run(
              """
                MATCH (u:User)-[:CREATED_REVIEW]->(r:Review{id:$review_id})-[:REVIEW_TO_BOOK]->(b:Book)
                RETURN u.id as user_id,u.username as username,u.photo as photo,r.rate as rate,r.description as description,b.name as name,r.id as review_id,b.id as book_id,r.time_of_post as time_of_post

              """,
              review_id=str(review_id)
 
        )
       
        
        record=await result.single()
        photo_user=None
        if record['photo']==None:
                          photo_user=None
        else:
                photo_user=f"http://localhost:9000/fotografije/{record['photo']}"
        return {
                  'username':record['username'],
                  'user_id':record['user_id'],
                  "photo":photo_user,
                  'rate':record['rate'],
                  'description':record['description'],
                  'name':record['name'],
                  'review_id':record['review_id'],
                  'book_id':record['book_id'],
                  'time_of_post':record['time_of_post']
             }

