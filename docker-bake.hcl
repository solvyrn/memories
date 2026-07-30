variable "TAG" {
    default = "latest"
}

group "default" {
    targets = ["api", "web"]
}

target "api" {
    context    = "."
    dockerfile = "services/api/Dockerfile"
    tags       = ["memories/api:${TAG}"]
}

target "web" {
    context    = "."
    dockerfile = "services/web/Dockerfile"
    tags       = ["memories/web:${TAG}"]
}