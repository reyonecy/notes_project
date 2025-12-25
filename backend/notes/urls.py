from django.urls import path


from .views import (
    RegisterView,
    LoginView,
    NoteListCreateView,
    NoteDeleteView
)


urlpatterns = [
    path('auth/register/', RegisterView.as_view(),name ='register'),
    path('auth/login/',LoginView.as_view(),name ='login'),
    path('notes/',NoteListCreateView.as_view(),name ='notes'),
    path('notes/<int:pk>/',NoteDeleteView.as_view(),name ='note-delete')
]
