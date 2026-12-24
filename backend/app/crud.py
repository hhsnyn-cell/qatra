from .database import get_connection
from .schemas import WaterPointCreate, WaterPointUpdate

def _to_dict(row):
    return dict(row) if row else None

def list_points(area=None, water_type=None, status=None, limit=100, offset=0):
    conditions, params = [], []
    if area:
        conditions.append('area = ?'); params.append(area)
    if water_type:
        conditions.append('type = ?'); params.append(water_type)
    if status:
        conditions.append('status = ?'); params.append(status)
    where = (' WHERE ' + ' AND '.join(conditions)) if conditions else ''
    with get_connection() as db:
        total = db.execute(f'SELECT COUNT(*) FROM water_points{where}', params).fetchone()[0]
        rows = db.execute(
            f'SELECT * FROM water_points{where} ORDER BY id DESC LIMIT ? OFFSET ?',
            [*params, limit, offset]
        ).fetchall()
    return [_to_dict(row) for row in rows], total

def get_point(point_id):
    with get_connection() as db:
        return _to_dict(db.execute('SELECT * FROM water_points WHERE id = ?', (point_id,)).fetchone())

def create_point(point: WaterPointCreate):
    data = point.model_dump()
    with get_connection() as db:
        cursor = db.execute(
            'INSERT INTO water_points (name, area, time, type, status) VALUES (?, ?, ?, ?, ?)',
            (data['name'], data['area'], data['time'], data['type'], data['status'])
        )
        point_id = cursor.lastrowid
    return get_point(point_id)

def update_point(point_id: int, point: WaterPointUpdate):
    data = point.model_dump()
    with get_connection() as db:
        cursor = db.execute(
            '''UPDATE water_points SET name=?, area=?, time=?, type=?, status=?,
               updated_at=CURRENT_TIMESTAMP WHERE id=?''',
            (data['name'], data['area'], data['time'], data['type'], data['status'], point_id)
        )
        if cursor.rowcount == 0:
            return None
    return get_point(point_id)

def delete_point(point_id: int):
    with get_connection() as db:
        cursor = db.execute('DELETE FROM water_points WHERE id = ?', (point_id,))
        return cursor.rowcount > 0

def stats():
    with get_connection() as db:
        row = db.execute('''SELECT COUNT(*) AS total,
            SUM(status='available') AS available, SUM(status='soon') AS soon,
            SUM(status='empty') AS empty, SUM(status='nothing') AS "nothing"
            FROM water_points''').fetchone()
    return {key: int(row[key] or 0) for key in ('total', 'available', 'soon', 'empty', 'nothing')}
