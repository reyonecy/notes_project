

from django.shortcuts import render
from rest_framework import generics,  permissions  
from django.contrib.auth.models import User
from rest_framework.response import Response 
from rest_framework_simplejwt.views import TokenObtainPairView


from .models import Note 
from .serializers import (
    UserSerializer,
    RegisterSerializer,
    NoteSerializer
)

 # Right now we are using the generics.APIView 
 # but we can later replace with the ViewSets which will make the code shorter with all CRUD operations in single Class
class RegisterView(generics.CreateAPIView):  # CreateAPIView only works for the post request .
                                             # Since we have to register the user so we only need post request so we need CreateAPIView
    queryset = User.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = RegisterSerializer

class LoginView(TokenObtainPairView):
    permission_classes = [permissions.AllowAny]




class NoteListCreateView(generics.ListCreateAPIView):  # ListCreateAPIView for the both Get and Post

    serializer_class = NoteSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Note.objects.filter(owner = self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(owner= self.request.user)



class  NoteDeleteView(generics.DestroyAPIView): # Since this only needs the DELETE Request
    serializer_class = NoteSerializer
    permission_classes = [permissions.IsAuthenticated]


    def get_queryset(self):
        return Note.objects.filter(owner = self.request.user)
    

    





    

