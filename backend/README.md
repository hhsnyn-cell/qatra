# Qatra REST API

واجهة REST API لإدارة نقاط توزيع المياه في مشروع شبكة الأمل. مبنية باستخدام FastAPI وSQLite، وتوفر CRUD كاملًا مع التحقق من المدخلات والفلترة والإحصائيات.

## التشغيل

من مجلد المشروع:

```bash
cd backend
python3 -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

التوثيق التفاعلي: `http://127.0.0.1:8000/docs`

## المسارات

- `GET /api/health` فحص حالة الخدمة.
- `GET /api/water-points` عرض النقاط، مع `area`, `water_type`, `status`, `limit`, `offset`.
- `GET /api/water-points/{id}` عرض نقطة واحدة.
- `POST /api/water-points` إضافة نقطة.
- `PUT /api/water-points/{id}` تعديل نقطة.
- `DELETE /api/water-points/{id}` حذف نقطة.
- `GET /api/water-points/stats` إحصائيات الحالات.

مثال جسم الطلب:

```json
{"name":"نقطة النصيرات الرئيسية","area":"النصيرات","time":"10:30","type":"مياه شرب","status":"available"}
```

يمكن تغيير مكان قاعدة البيانات عبر متغير البيئة `QATRA_DB_PATH`.
