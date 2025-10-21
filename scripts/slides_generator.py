import re
from pptx import Presentation
from pptx.util import Pt, Inches
from pptx.enum.text import PP_ALIGN, MSO_VERTICAL_ANCHOR
from pptx.dml.color import RGBColor

# # === Example Input ===
# slide_text = """
# **Slide 1**
# Title: Introduction to Matrix Notation
# Subtitle: Defining Key Concepts
# Points:
# - Definition of a matrix
# - Explanation of matrix notation
# - Importance of coefficients vs. variables
# - Usage of augmented matrix notation

# ---

# **Slide 2**
# Title: Constructing a Coefficient Matrix
# Subtitle: Basic Examples
# Points:
# - Example of constructing a simple coefficient matrix
# - Highlighting rows corresponding to each variable
# - Illustrating how to handle missing variables

# ---

# **Slide 3**
# Title: Creating Augmented Matrices
# Subtitle: Practical Application
# Points:
# - Steps to convert non-standardized equations into standard form
# - How to handle additional operations like adding/subtracting constants
# - Demonstration with example problem

# ---

# **Slide 4**
# Title: Matrix Dimensions
# Subtitle: Understanding Dimensions
# Points:
# - Explanation of M by N coefficient matrices
# - Example problems involving larger/more complex matrices

# ---

# **Slide 5**
# Title: Practice Problems
# Subtitle: Additional Exercises
# Points:
# - Provide exercises for students to solve
# - Include step-by-step solutions for verification

# ---

# **Slide 6**
# Title: Matrix Operations
# Subtitle: Further Exploration
# Points:
# - Brief introduction to basic operations (addition, multiplication)
# - Real-world applications of matrix operations

# ---

# **Slide 7**
# Title: Conclusion Recap
# Subtitle: Summarize Key Points
# Points:
# - Quick recap of key concepts covered
# - Encourage further study/exercises

# ---

# **Slide 8**
# Title: Support Us!
# Subtitle: Supporting Content Creation
# Points:
# - Mention support options for Patreon subscribers
# - Encourage feedback through email

# ---

# **Slide 9**
# Title: Questions & Answers
# Subtitle: Engagement
# Points:
# - Open floor for questions
# - Encourage interaction and discussion

# ---

# **Slide 10**
# Title: Thank You
# Subtitle: Closing Note
# Points:
# - Express gratitude for attention
# - Reminder about future content availability
# """

# === Step 1: Parse the input ===
def parse_slides(raw_text):
    slides = []
    slide_blocks = re.split(r"-{3,}", raw_text.strip())

    for block in slide_blocks:
        slide_data = {}
        slide_match = re.search(r"\*\*Slide\s+(\d+)\*\*", block)
        slide_data["slide_number"] = int(slide_match.group(1)) if slide_match else None
        title_match = re.search(r"Title:\s*(.+)", block)
        slide_data["title"] = title_match.group(1).strip() if title_match else "Untitled"
        subtitle_match = re.search(r"Subtitle:\s*(.+)", block)
        slide_data["subtitle"] = subtitle_match.group(1).strip() if subtitle_match else ""
        points_match = re.findall(r"-\s*(.+)", block)
        slide_data["points"] = points_match if points_match else []
        slides.append(slide_data)
    return slides


# === Step 2: Create PowerPoint from template ===
def create_presentation(parsed_slides, template_path, output_path):
    """Create a PowerPoint presentation from parsed slide data
    
    Args:
        parsed_slides (list): List of slide data dictionaries
        template_path (str): Path to the template PPTX file
        output_path (str): Path where the generated PPTX should be saved
    """
    prs = Presentation(template_path)

    # starting from slide 2 (index 1)
    start_index = 1
    for i, slide_info in enumerate(parsed_slides):
        slide_index = start_index + i

        if slide_index < len(prs.slides):
            slide = prs.slides[slide_index]
        else:
            # if template runs out, add blank slide
            slide_layout = prs.slide_layouts[6]  # blank layout
            slide = prs.slides.add_slide(slide_layout)

        # === Add a left-side text box ===
        left = Inches(2.0)
        top = Inches(2.0)
        width = Inches(8.0)  # Make the text box wider
        height = Inches(5.5) # Make the text box taller

        text_box = slide.shapes.add_textbox(left, top, width, height)
        text_frame = text_box.text_frame
        text_frame.word_wrap = True
        
        # CHANGED: Anchored text to the top of the box, not the middle
        text_frame.vertical_anchor = MSO_VERTICAL_ANCHOR.TOP 

        # === Title ===
        title_p = text_frame.add_paragraph()
        title_p.text = slide_info["title"]
        title_p.font.size = Pt(44) # CHANGED: User request
        title_p.font.bold = True
        title_p.alignment = PP_ALIGN.LEFT
        title_p.space_after = Pt(14) # CHANGED: Adjusted spacing

        # === Subtitle ===
        if slide_info["subtitle"]:
            subtitle_p = text_frame.add_paragraph()
            subtitle_p.text = slide_info["subtitle"]
            subtitle_p.font.size = Pt(32) # CHANGED: Increased size
            subtitle_p.font.bold = False
            subtitle_p.font.underline = True
            subtitle_p.font.color.rgb = RGBColor(60, 60, 60)
            subtitle_p.alignment = PP_ALIGN.LEFT
            subtitle_p.space_after = Pt(18) # CHANGED: Adjusted spacing

        # === Points ===
        for point in slide_info["points"]:
            p = text_frame.add_paragraph()
            p.text = f"• {point}"
            p.level = 0
            p.font.size = Pt(26) # CHANGED: Increased size
            p.font.bold = False
            p.space_after = Pt(12) # CHANGED: Adjusted spacing
            p.alignment = PP_ALIGN.LEFT

    prs.save(output_path)
    print(f"✅ Slides updated and saved to: {output_path}")


# # === Run the script ===
# if __name__ == "__main__":
#     slides_data = parse_slides(slide_text)
#     print(f"📊 Parsed {len(slides_data)} slides.")
#     create_presentation(slides_data)
