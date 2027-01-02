variable "TAG" {
    default = "latest"
}

group "default" {
    targets = ["api", "web"]
}

target "api" {
    context    = "."
    dockerfile = "services/api/Dockerfile"
    tags       = ["ghcr.io/solvyrn/memories/api:${TAG}"]
}

target "web" {
    context    = "."
    dockerfile = "services/web/Dockerfile"
    tags       = ["ghcr.io/solvyrn/memories/web:${TAG}"]
}