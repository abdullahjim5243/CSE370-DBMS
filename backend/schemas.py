from pydantic import BaseModel


class TransportCreate(BaseModel):
    transport_type: str
    transport_number: str
    capacity: int | None = None
    company_id: int | None = None

class StopCreate(BaseModel):
    stop_name: str
    location: str | None = None
    latitude: float | None = None
    longitude: float | None = None


class RouteCreate(BaseModel):
    route_name: str
    route_number: str | None = None


class RouteStopCreate(BaseModel):
    stop_id: int
    stop_sequence: int
    distance_from_previous: float | None = None