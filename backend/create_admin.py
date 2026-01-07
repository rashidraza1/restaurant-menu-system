import requests

API_URL = "http://localhost:8000"

def create_admin():
    username = "admin"
    password = "adminpassword"
    
    try:
        response = requests.post(
            f"{API_URL}/auth/register",
            json={"username": username, "password": password}
        )
        if response.status_code == 200:
            print("Admin user created successfully.")
            print(f"Username: {username}")
            print(f"Password: {password}")
        elif response.status_code == 400 and "already registered" in response.text:
            print("Admin user already exists.")
        else:
            print(f"Failed to create admin user: {response.text}")
    except Exception as e:
        print(f"Error connecting to API: {e}")

if __name__ == "__main__":
    create_admin()
