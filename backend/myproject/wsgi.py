import os
from django.core.wsgi import get_wsgi_application

# Replace 'myproject' with your actual project folder name (the folder that has settings.py)
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'myproject.settings')

application = get_wsgi_application()
