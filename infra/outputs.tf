output "public_ip" {
  value = azurerm_public_ip.pip.ip_address
}

output "ssh_command" {
  value = "ssh -i ~/.ssh/pharmago_azure ${var.admin_username}@${azurerm_public_ip.pip.ip_address}"
}
