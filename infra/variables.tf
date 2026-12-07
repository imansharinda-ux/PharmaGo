variable "project" {
  type    = string
  default = "pharmago"
}

variable "location" {
  type    = string
  default = "eastasia"
}

variable "vm_size" {
  type    = string
  default = "Standard_B2ats_v2"
}

variable "admin_username" {
  type    = string
  default = "azureuser"
}

variable "ssh_public_key_path" {
  type    = string
  default = "~/.ssh/pharmago_azure.pub"
}
