"""
Directory and path management for the system
"""
import os
import shutil
import time
from datetime import datetime

class PathManager:
    def __init__(self):
        # Base directories
        self.base_dir = os.path.dirname(os.path.dirname(__file__))
        
        # Cache directory structure
        self.cache_dir = os.path.join(self.base_dir, "cache")
        self.dirs = {
            "transcripts": os.path.join(self.cache_dir, "transcripts"),
            "videos": os.path.join(self.cache_dir, "videos"),
            "images": os.path.join(self.cache_dir, "images"),
            "detected": os.path.join(self.cache_dir, "detected_frames"),
            "slides": os.path.join(self.cache_dir, "slides"),
            "temp": os.path.join(self.cache_dir, "temp")
        }
        
        # Create all directories
        for dir_path in self.dirs.values():
            os.makedirs(dir_path, exist_ok=True)

    def get_path(self, category, filename=None):
        """Get path for a specific category and optional filename"""
        if filename:
            return os.path.join(self.dirs[category], filename)
        return self.dirs[category]

    def save_file(self, category, source_path, new_filename=None):
        """Save a file to the appropriate directory"""
        if not new_filename:
            new_filename = os.path.basename(source_path)
        dest_path = os.path.join(self.dirs[category], new_filename)
        
        # Convert paths to absolute paths for comparison
        abs_source = os.path.abspath(source_path)
        abs_dest = os.path.abspath(dest_path)
        
        # Only copy if source and destination are different
        if abs_source != abs_dest:
            # If destination exists, remove it first
            if os.path.exists(dest_path):
                os.remove(dest_path)
            shutil.copy2(source_path, dest_path)
        return dest_path

    def cleanup_old_files(self, max_age_hours=24):
        """Clean up files older than specified hours"""
        current_time = time.time()
        for dir_path in self.dirs.values():
            for filename in os.listdir(dir_path):
                file_path = os.path.join(dir_path, filename)
                if os.path.getctime(file_path) < current_time - (max_age_hours * 3600):
                    try:
                        os.remove(file_path)
                    except Exception as e:
                        print(f"⚠️ Could not delete {file_path}: {e}")

    def get_latest_file(self, category):
        """Get the most recently created file in a category"""
        dir_path = self.dirs[category]
        files = [(f, os.path.getctime(os.path.join(dir_path, f))) 
                for f in os.listdir(dir_path)]
        if not files:
            return None
        latest_file = max(files, key=lambda x: x[1])[0]
        return os.path.join(dir_path, latest_file)