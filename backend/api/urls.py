from django.urls import path
from . import views
urlpatterns = [
    path("notes/",views.NoteListCreate.as_view(),name="note-list"),
    path("notes/delete/<int:pk>/",views.NoteDelete.as_view(),name="note-delete")
] #forwards the urls from the main app to here and handles it from here