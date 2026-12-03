# Copyright 2026 Anrotex IT Systems LLP.
# Learning and evaluation only: https://www.anrotex.com/downloads-policy
terraform {
  required_version = ">= 1.7, < 2.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 6.70.0"
    }
  }
}

variable "moto_port" {
  description = "Port of the Moto simulator running on this computer."
  type        = number
  default     = 5001
  validation {
    condition     = var.moto_port >= 1024 && var.moto_port <= 65535 && floor(var.moto_port) == var.moto_port
    error_message = "Use a local port between 1024 and 65535."
  }
}

# These dummy credentials and local endpoints are only for this exercise.
provider "aws" {
  region                      = "us-east-1"
  access_key                  = "test"
  secret_key                  = "test"
  shared_config_files         = []
  shared_credentials_files    = []
  skip_credentials_validation = true
  skip_metadata_api_check     = true
  skip_requesting_account_id  = true

  endpoints {
    ec2 = "http://127.0.0.1:${var.moto_port}"
    sts = "http://127.0.0.1:${var.moto_port}"
  }
}

resource "aws_vpc" "example" {
  cidr_block = "10.42.0.0/24"
  tags = {
    Name  = "terraform-drift-example"
    Owner = "platform"
  }
}

output "vpc_id" {
  value = aws_vpc.example.id
}
