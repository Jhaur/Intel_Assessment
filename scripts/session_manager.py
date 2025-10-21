# session_manager.py
class SessionManager:
    def __init__(self):
        self.current_session = []
        self.current_session_id = 1

    def add_message(self, message):
        self.current_session.append(message)

    def get_session_messages(self):
        return self.current_session

    def next_session(self):
        self.current_session = []
        self.current_session_id += 1
