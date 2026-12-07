from django.http import HttpResponse, JsonResponse
from django.urls import path


def index(request):
    return HttpResponse(
        '<!doctype html><html lang="en"><meta charset="utf-8">'
        '<title>Django on Bavrik</title><link rel="stylesheet" href="/static/site.css">'
        '<h1>Django on Bavrik</h1></html>'
    )


def health(request):
    return JsonResponse({"status": "ok"})


urlpatterns = [path("", index), path("health", health)]
