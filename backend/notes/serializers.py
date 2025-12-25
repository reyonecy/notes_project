from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Note



class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id','username','email']



class RegisterSerializer(serializers.ModelSerializer):  # This one is for registering the users
    password = serializers.CharField(write_only = True)

    class Meta:
        model = User
        fields = ['username','email','password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username= validated_data['username'],
            email = validated_data['email'],
            password = validated_data['password']   
        )
        return user
    

class NoteSerializer(serializers.ModelSerializer):
    owner = serializers.ReadOnlyField(source = 'owner.username')
    class Meta:
        model = Note
        fields = ['id','title','content','owner','created_at', 'updated_at']
    
    def validate_title(self, value):
        if len(value) < 3:
            raise serializers.ValidationError("Title too short")
        return value

    def validate_content(self, value):
        if len(value) < 3:
            raise serializers.ValidationError("Content should be well described.")
        return value




