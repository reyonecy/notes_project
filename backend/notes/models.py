from django.db import models
from django.contrib.auth.models import User 
# This User model contains username, email and password so we dont have to define the user explicitly .


# Register your models here.


class Note(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name= 'notes') 
    created_at = models.DateTimeField(auto_now_add= True) # runs only once when created
    updated_at = models.DateTimeField(auto_now=True) # updates every save

    def __str__(self):
        return self.title



