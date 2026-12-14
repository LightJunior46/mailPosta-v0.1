"""Prueba inicial para el cliente"""
import customtkinter as ctk
import requests

ctk.set_appearance_mode("dark")

app = ctk.CTk()
app.title("mailPosta - ver. 0.1 (Cádiz)")
app.geometry("400x300")

label = ctk.CTkLabel(app, text="mailPosta v0.1 Cádiz",
                     font=("Arial", 20, "bold"))
label.pack(pady=40)


def check_server():
    """probar el servidor"""
    try:
        r = requests.get("http://localhost:3000/api/health", timeout=2)
        status = r.json().get("status", "desconocido")
        result_label.configure(text=f"Servidor: {status}")
    except Exception:
        result_label.configure(text="Servidor: Apagado")


btn = ctk.CTkButton(app, text="Comprobar servidor", command=check_server)
btn.pack(pady=10)

result_label = ctk.CTkLabel(app, text="Servidor: —")
result_label.pack(pady=10)

app.mainloop()
