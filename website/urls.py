from django.urls import path
from .views import (
    AboutView, SkillView,
    ProjectView, BlogView,
    ContactCreateView
)

urlpatterns = [
    path('about/', AboutView.as_view()),
    path('skills/', SkillView.as_view()),
    path('projects/', ProjectView.as_view()),
    path('blogs/', BlogView.as_view()),
    path('contact/', ContactCreateView.as_view()),
]
