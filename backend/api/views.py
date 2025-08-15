from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework import generics
from .serializers import UserSerializer,NoteSerializer
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Note
# Create your views here.
class CreateUserView(generics.ListCreateAPIView): #generic view built into jango that will autom handle creating a new user /obj
    queryset = User.objects.all()
    serializer_class = UserSerializer #tells the view what kinda data to accept
    permission_classes = [AllowAny] #specifies who can call this
class NoteListCreate(generics.ListCreateAPIView):
    serializer_class = NoteSerializer
    permission_class = [IsAuthenticated] #you cannot call this root unless you pass a valid jwt token
    def get_queryset(self): #get the notes that the user owns
        user = self.request.user #gives us the user who is interacting with our root
        return Note.objects.filter(author=user)
    def perform_create(self,serializer):
        if serializer.is_valid():
            serializer.save(author=self.request.user)
        else:
            print(serializer.errors)
class NoteDelete(generics.DestroyAPIView):
    serializer_class = NoteSerializer
    permission_class = [IsAuthenticated] #deletes the notes if we are authenticated
    def get_queryset(self): #gets the notes that the user owns
        user = self.request.user #gives us the user who is interacting with our root
        return Note.objects.filter(author=user)