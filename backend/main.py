from fastapi import FastAPI, Depends, HTTPException, status
from backend.database import get_db
from backend.schemas import TransportCreate, StopCreate, RouteCreate, RouteStopCreate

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


@app.post("/transports", status_code=status.HTTP_201_CREATED)
def create_transport(
    transport: TransportCreate,
    db=Depends(get_db)
):
    cursor = db.cursor()

    sql = """
        INSERT INTO transport
        (transport_type, transport_number, capacity, company_id)
        VALUES (%s, %s, %s, %s)
    """

    values = (
        transport.transport_type,
        transport.transport_number,
        transport.capacity,
        transport.company_id
    )

    cursor.execute(sql, values)
    db.commit()

    transport_id = cursor.lastrowid

    cursor.close()

    return {
        "transport_id": transport_id,
        "transport_type": transport.transport_type,
        "transport_number": transport.transport_number,
        "capacity": transport.capacity,
        "company_id": transport.company_id
    }

@app.get("/transports")
def get_transports(db=Depends(get_db)):
    cursor = db.cursor(dictionary=True)

    sql = """
        SELECT
            transport_id,
            transport_type,
            transport_number,
            capacity,
            company_id
        FROM transport
    """

    cursor.execute(sql)
    transports = cursor.fetchall()

    cursor.close()

    return transports


@app.get("/transports/{transport_id}")
def get_transport(transport_id: int, db=Depends(get_db)):
    cursor = db.cursor(dictionary=True)

    sql = """
        SELECT
            transport_id,
            transport_type,
            transport_number,
            capacity,
            company_id
        FROM transport
        WHERE transport_id = %s
    """

    cursor.execute(sql, (transport_id,))
    transport = cursor.fetchone()

    cursor.close()

    if transport is None:
        raise HTTPException(
            status_code=404,
            detail="Transport not found"
        )

    return transport


@app.get("/transports/{transport_id}")
def get_transport(transport_id: int, db=Depends(get_db)):
    cursor = db.cursor(dictionary=True)

    sql = """
        SELECT
            transport_id,
            transport_type,
            transport_number,
            capacity,
            company_id
        FROM transport
        WHERE transport_id = %s
    """

    cursor.execute(sql, (transport_id,))
    transport = cursor.fetchone()

    cursor.close()

    if transport is None:
        raise HTTPException(
            status_code=404,
            detail="Transport not found"
        )

    return transport



@app.put("/transports/{transport_id}")
def update_transport(
    transport_id: int,
    transport: TransportCreate,
    db=Depends(get_db)
):
    cursor = db.cursor()

    # First check whether the transport exists
    cursor.execute(
        "SELECT transport_id FROM transport WHERE transport_id = %s",
        (transport_id,)
    )

    existing_transport = cursor.fetchone()

    if existing_transport is None:
        cursor.close()
        raise HTTPException(
            status_code=404,
            detail="Transport not found"
        )

    sql = """
        UPDATE transport
        SET
            transport_type = %s,
            transport_number = %s,
            capacity = %s,
            company_id = %s
        WHERE transport_id = %s
    """

    values = (
        transport.transport_type,
        transport.transport_number,
        transport.capacity,
        transport.company_id,
        transport_id
    )

    cursor.execute(sql, values)
    db.commit()

    cursor.close()

    return {
        "message": "Transport updated successfully",
        "transport_id": transport_id
    }


@app.delete("/transports/{transport_id}")
def delete_transport(
    transport_id: int,
    db=Depends(get_db)
):
    cursor = db.cursor()

    # Check whether the transport exists
    cursor.execute(
        "SELECT transport_id FROM transport WHERE transport_id = %s",
        (transport_id,)
    )

    existing_transport = cursor.fetchone()

    if existing_transport is None:
        cursor.close()
        raise HTTPException(
            status_code=404,
            detail="Transport not found"
        )

    # Delete the transport
    cursor.execute(
        "DELETE FROM transport WHERE transport_id = %s",
        (transport_id,)
    )

    db.commit()
    cursor.close()

    return {
        "message": "Transport deleted successfully",
        "transport_id": transport_id
    }


@app.post("/stops")
def create_stop(stop: StopCreate, db=Depends(get_db)):
    cursor = db.cursor()

    sql = """
        INSERT INTO stops
        (stop_name, location, latitude, longitude)
        VALUES (%s, %s, %s, %s)
    """

    values = (
        stop.stop_name,
        stop.location,
        stop.latitude,
        stop.longitude
    )

    cursor.execute(sql, values)
    db.commit()

    stop_id = cursor.lastrowid

    cursor.close()

    return {
        "message": "Stop created successfully",
        "stop_id": stop_id
    }


@app.get("/stops")
def get_stops(db=Depends(get_db)):
    cursor = db.cursor(dictionary=True)

    sql = """
        SELECT
            stop_id,
            stop_name,
            location,
            latitude,
            longitude
        FROM stops
    """

    cursor.execute(sql)
    stops = cursor.fetchall()

    cursor.close()

    return stops


@app.get("/stops/{stop_id}")
def get_stop(stop_id: int, db=Depends(get_db)):
    cursor = db.cursor(dictionary=True)

    sql = """
        SELECT
            stop_id,
            stop_name,
            location,
            latitude,
            longitude
        FROM stops
        WHERE stop_id = %s
    """

    cursor.execute(sql, (stop_id,))
    stop = cursor.fetchone()

    cursor.close()

    if stop is None:
        raise HTTPException(status_code=404, detail="Stop not found")

    return stop




@app.put("/stops/{stop_id}")
def update_stop(stop_id: int, stop: StopCreate, db=Depends(get_db)):
    cursor = db.cursor()

    # Check if the stop exists
    check_sql = """
        SELECT stop_id
        FROM stops
        WHERE stop_id = %s
    """

    cursor.execute(check_sql, (stop_id,))
    existing_stop = cursor.fetchone()

    if existing_stop is None:
        cursor.close()
        raise HTTPException(status_code=404, detail="Stop not found")

    # Update the stop
    update_sql = """
        UPDATE stops
        SET
            stop_name = %s,
            location = %s,
            latitude = %s,
            longitude = %s
        WHERE stop_id = %s
    """

    values = (
        stop.stop_name,
        stop.location,
        stop.latitude,
        stop.longitude,
        stop_id
    )

    cursor.execute(update_sql, values)
    db.commit()

    cursor.close()

    return {
        "message": "Stop updated successfully",
        "stop_id": stop_id
    }


@app.delete("/stops/{stop_id}")
def delete_stop(stop_id: int, db=Depends(get_db)):
    cursor = db.cursor()

    # Check if the stop exists
    check_sql = """
        SELECT stop_id
        FROM stops
        WHERE stop_id = %s
    """

    cursor.execute(check_sql, (stop_id,))
    existing_stop = cursor.fetchone()

    if existing_stop is None:
        cursor.close()
        raise HTTPException(status_code=404, detail="Stop not found")

    # Delete the stop
    delete_sql = """
        DELETE FROM stops
        WHERE stop_id = %s
    """

    cursor.execute(delete_sql, (stop_id,))
    db.commit()

    cursor.close()

    return {
        "message": "Stop deleted successfully",
        "stop_id": stop_id
    }


@app.post("/routes")
def create_route(route: RouteCreate, db=Depends(get_db)):
    cursor = db.cursor()

    sql = """
        INSERT INTO routes
        (route_name, route_number)
        VALUES (%s, %s)
    """

    values = (
        route.route_name,
        route.route_number
    )

    cursor.execute(sql, values)
    db.commit()

    route_id = cursor.lastrowid

    cursor.close()

    return {
        "message": "Route created successfully",
        "route_id": route_id
    }

@app.get("/routes")
def get_routes(db=Depends(get_db)):
    cursor = db.cursor(dictionary=True)

    sql = """
        SELECT
            route_id,
            route_name,
            route_number
        FROM routes
    """

    cursor.execute(sql)
    routes = cursor.fetchall()

    cursor.close()

    return routes

@app.get("/routes/{route_id}")
def get_route(route_id: int, db=Depends(get_db)):
    cursor = db.cursor(dictionary=True)

    sql = """
        SELECT
            route_id,
            route_name,
            route_number
        FROM routes
        WHERE route_id = %s
    """

    cursor.execute(sql, (route_id,))
    route = cursor.fetchone()

    cursor.close()

    if route is None:
        raise HTTPException(
            status_code=404,
            detail="Route not found"
        )

    return route

@app.put("/routes/{route_id}")
def update_route(
    route_id: int,
    route: RouteCreate,
    db=Depends(get_db)
):
    cursor = db.cursor()

    # Check if route exists
    check_sql = """
        SELECT route_id
        FROM routes
        WHERE route_id = %s
    """

    cursor.execute(check_sql, (route_id,))
    existing_route = cursor.fetchone()

    if existing_route is None:
        cursor.close()
        raise HTTPException(
            status_code=404,
            detail="Route not found"
        )

    # Update route
    update_sql = """
        UPDATE routes
        SET
            route_name = %s,
            route_number = %s
        WHERE route_id = %s
    """

    values = (
        route.route_name,
        route.route_number,
        route_id
    )

    cursor.execute(update_sql, values)
    db.commit()

    cursor.close()

    return {
        "message": "Route updated successfully",
        "route_id": route_id
    }


@app.delete("/routes/{route_id}")
def delete_route(route_id: int, db=Depends(get_db)):
    cursor = db.cursor()

    # Check if route exists
    check_sql = """
        SELECT route_id
        FROM routes
        WHERE route_id = %s
    """

    cursor.execute(check_sql, (route_id,))
    existing_route = cursor.fetchone()

    if existing_route is None:
        cursor.close()
        raise HTTPException(
            status_code=404,
            detail="Route not found"
        )

    # Delete route
    delete_sql = """
        DELETE FROM routes
        WHERE route_id = %s
    """

    cursor.execute(delete_sql, (route_id,))
    db.commit()

    cursor.close()

    return {
        "message": "Route deleted successfully",
        "route_id": route_id
    }


@app.post("/routes/{route_id}/stops")
def add_stop_to_route(
    route_id: int,
    route_stop: RouteStopCreate,
    db=Depends(get_db)
):
    cursor = db.cursor()

    # Check whether route exists
    check_route_sql = """
        SELECT route_id
        FROM routes
        WHERE route_id = %s
    """

    cursor.execute(check_route_sql, (route_id,))
    existing_route = cursor.fetchone()

    if existing_route is None:
        cursor.close()
        raise HTTPException(
            status_code=404,
            detail="Route not found"
        )

    # Check whether stop exists
    check_stop_sql = """
        SELECT stop_id
        FROM stops
        WHERE stop_id = %s
    """

    cursor.execute(check_stop_sql, (route_stop.stop_id,))
    existing_stop = cursor.fetchone()

    if existing_stop is None:
        cursor.close()
        raise HTTPException(
            status_code=404,
            detail="Stop not found"
        )

    # Add stop to route
    insert_sql = """
        INSERT INTO route_stops
        (route_id, stop_id, stop_sequence, distance_from_previous)
        VALUES (%s, %s, %s, %s)
    """

    values = (
        route_id,
        route_stop.stop_id,
        route_stop.stop_sequence,
        route_stop.distance_from_previous
    )

    cursor.execute(insert_sql, values)
    db.commit()

    cursor.close()

    return {
        "message": "Stop added to route successfully",
        "route_id": route_id,
        "stop_id": route_stop.stop_id
    }


@app.get("/routes/{route_id}/stops")
def get_route_stops(route_id: int, db=Depends(get_db)):
    cursor = db.cursor(dictionary=True)

    # Check whether route exists
    check_route_sql = """
        SELECT route_id
        FROM routes
        WHERE route_id = %s
    """

    cursor.execute(check_route_sql, (route_id,))
    existing_route = cursor.fetchone()

    if existing_route is None:
        cursor.close()
        raise HTTPException(
            status_code=404,
            detail="Route not found"
        )

    sql = """
        SELECT
            rs.route_id,
            rs.stop_id,
            s.stop_name,
            s.location,
            s.latitude,
            s.longitude,
            rs.stop_sequence,
            rs.distance_from_previous
        FROM route_stops rs
        JOIN stops s
            ON rs.stop_id = s.stop_id
        WHERE rs.route_id = %s
        ORDER BY rs.stop_sequence
    """

    cursor.execute(sql, (route_id,))
    route_stops = cursor.fetchall()

    cursor.close()

    return route_stops



@app.put("/routes/{route_id}/stops/{stop_id}")
def update_route_stop(
    route_id: int,
    stop_id: int,
    route_stop: RouteStopCreate,
    db=Depends(get_db)
):
    cursor = db.cursor()

    check_sql = """
        SELECT route_id, stop_id
        FROM route_stops
        WHERE route_id = %s
        AND stop_id = %s
    """

    cursor.execute(check_sql, (route_id, stop_id))
    existing_route_stop = cursor.fetchone()

    if existing_route_stop is None:
        cursor.close()
        raise HTTPException(
            status_code=404,
            detail="Stop is not assigned to this route"
        )

    update_sql = """
        UPDATE route_stops
        SET
            stop_sequence = %s,
            distance_from_previous = %s
        WHERE route_id = %s
        AND stop_id = %s
    """

    values = (
        route_stop.stop_sequence,
        route_stop.distance_from_previous,
        route_id,
        stop_id
    )

    cursor.execute(update_sql, values)
    db.commit()

    cursor.close()

    return {
        "message": "Route stop updated successfully",
        "route_id": route_id,
        "stop_id": stop_id
    }


@app.delete("/routes/{route_id}/stops/{stop_id}")
def remove_stop_from_route(
    route_id: int,
    stop_id: int,
    db=Depends(get_db)
):
    cursor = db.cursor()

    check_sql = """
        SELECT route_id, stop_id
        FROM route_stops
        WHERE route_id = %s
        AND stop_id = %s
    """

    cursor.execute(check_sql, (route_id, stop_id))
    existing_route_stop = cursor.fetchone()

    if existing_route_stop is None:
        cursor.close()
        raise HTTPException(
            status_code=404,
            detail="Stop is not assigned to this route"
        )

    delete_sql = """
        DELETE FROM route_stops
        WHERE route_id = %s
        AND stop_id = %s
    """

    cursor.execute(delete_sql, (route_id, stop_id))
    db.commit()

    cursor.close()

    return {
        "message": "Stop removed from route successfully",
        "route_id": route_id,
        "stop_id": stop_id
    }







# @app.get("/")
# def root(db=Depends(get_db)):
#     return {"message": "NogorGoti API is running"}