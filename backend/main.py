from fastapi import FastAPI, Depends
from backend.database import get_db

app = FastAPI(title="NogorGoti API")


@app.get("/")
def root(db=Depends(get_db)):
    cursor = db.cursor()
    cursor.execute("SELECT 1")
    result = cursor.fetchone()
    cursor.close()

    return {
        "message": "NogorGoti API is running",
        "database": result[0] == 1
    }







# @app.get("/")
# def root(db=Depends(get_db)):
#     return {"message": "NogorGoti API is running"}