import numpy as np
import tensorflow as tf
from flask import Flask, request, jsonify
from PIL import Image, ImageOps

NAMES = ['micropirin_100', 'modex', 'other', 'trufen_extra']   # نفس ترتيب التدريب
THRESHOLD = 0.90

app = Flask(__name__)
app.json.ensure_ascii = False
model = tf.keras.models.load_model('rafeeq_model_v4.keras')


@app.get('/')
def test_page():
    # صفحة بسيطة للتجربة من المتصفح
    return '''
    <meta charset="utf-8">
    <form action="/predict" method="post" enctype="multipart/form-data">
      <p><input type="file" name="image" accept="image/*" required></p>
      <button>افحص</button>
    </form>
    '''


@app.post('/predict')
def predict():
    # العقد المتفق مع التطبيق (src/services/api.ts)
    file = request.files.get('image')
    if file is None:
        return jsonify(error='ما في صورة'), 400

    try:
        img = ImageOps.exif_transpose(Image.open(file.stream)).convert('RGB')
    except Exception:
        return jsonify(error='الملف مش صورة مدعومة'), 400

    x = np.array(img.resize((224, 224), Image.BILINEAR), dtype=np.float32)
    p = model.predict(x[None], verbose=0)[0]
    guess = NAMES[int(np.argmax(p))]
    confidence = float(p.max())

    if guess == 'other' or confidence < THRESHOLD:
        guess = 'unknown'

    return jsonify(medicine_id=guess, confidence=round(confidence, 4))


if __name__ == '__main__':
    # 0.0.0.0 حتى يقدر التلفون يوصل للسيرفر على نفس الشبكة
    app.run(host='0.0.0.0', port=5000)
