<template>
  <div class="container mx-auto max-w-5xl p-6">
    <!-- Toolbar -->
    <div v-if="editor" class="editor-box border rounded-lg bg-white">
      <div class="flex flex-wrap items-center gap-1 p-2 border-b bg-gray-50">
        <button
          class="editor-button"
          type="button"
          :class="{ 'is-active': editor.isActive('bold') }"
          :disabled="!editor.can().chain().focus().toggleBold().run()"
          @click="editor.chain().focus().toggleBold().run()"
          title="Bold (Ctrl/Cmd+B)"
        >
          <span aria-hidden="true"
            ><img src="\static\bold-solid.svg" alt="" class="editor_img"
          /></span>
        </button>

        <button
          class="editor-button"
          type="button"
          :class="{ 'is-active': editor.isActive('italic') }"
          :disabled="!editor.can().chain().focus().toggleItalic().run()"
          @click="editor.chain().focus().toggleItalic().run()"
          title="Italic (Ctrl/Cmd+I)"
        >
          <img src="\static\italic-solid.svg" alt="" class="editor_img" />
        </button>

        <button
          class="editor-button"
          type="button"
          :class="{ 'is-active': editor.isActive('strike') }"
          :disabled="!editor.can().chain().focus().toggleStrike().run()"
          @click="editor.chain().focus().toggleStrike().run()"
          title="Strikethrough"
        >
          <img
            src="\static\strikethrough-solid.svg"
            alt=""
            class="editor_img"
          />
        </button>

        <input
          type="color"
          class="editor-color-field"
          :value="editor.getAttributes('textStyle').color || '#000000'"
          @input="(e:any) => editor.chain().focus().setColor(e.target.value).run()"
          title="Text color"
        />

        <div class="separator" />

        <button class="editor-button" type="button" :class="{ 'is-active': editor.isActive('paragraph') }" @click="editor.chain().focus().setParagraph().run()" title="Paragraph">
          <Icon icon="mdi:format-paragraph" class="editor_icon" />
        </button>
        <button
          class="editor-button"
          type="buton"
          @click="editor.chain().focus().toggleHeading({ level: 1 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 1 }) }"
        >
          <div style="font-weight: 900">h1</div>
        </button>
        <button
          class="editor-button"
          type="buton"
          @click="editor.chain().focus().toggleHeading({ level: 2 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 2 }) }"
        >
          <div style="font-weight: 700">h2</div>
        </button>
        <button
          class="editor-button"
          type="buton"
          @click="editor.chain().focus().toggleHeading({ level: 3 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 3 }) }"
        >
          <div style="font-weight: 500">h3</div>
        </button>
        <button
          class="editor-button"
          type="buton"
          @click="editor.chain().focus().toggleHeading({ level: 4 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 4 }) }"
        >
          <div style="font-weight: 400">h4</div>
        </button>
        <button
          class="editor-button"
          type="buton"
          @click="editor.chain().focus().toggleHeading({ level: 5 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 5 }) }"
        >
          <div style="font-weight: 300">h2</div>
        </button>


        <div class="separator" />

        <button class="editor-button" type="button" :class="{ 'is-active': editor.isActive('bulletList') }" @click="editor.chain().focus().toggleBulletList().run()" title="Bullet list">
          <img src="/static/list-solid.svg" alt="" class="editor_img" />
        </button>
        <button class="editor-button" type="button" :class="{ 'is-active': editor.isActive('orderedList') }" @click="editor.chain().focus().toggleOrderedList().run()" title="Numbered list">
          <img src="\static\list-ol-solid.svg" alt="" class="editor_img" />
        </button>

        <div class="separator" />

        <button class="editor-button" type="button" :disabled="!editor.can().chain().focus().undo().run()" @click="editor.chain().focus().undo().run()" title="Undo">
          <img src="\static\rotate-left-solid.svg" alt="" class="editor_img" />
        </button>
        <button class="editor-button" type="button" :disabled="!editor.can().chain().focus().redo().run()" @click="editor.chain().focus().redo().run()" title="Redo">
          <Icon icon="mdi:redo" class="editor_icon" />
        </button>

        <div class="separator" />

        <button class="editor-button" type="button" @click="triggerImage" title="Insert image">
          <img src="\static\image-solid (2).svg" alt="" class="editor_img" />
        </button>
        <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="handleImageUpload" />

        <div class="ml-auto text-xs text-gray-500 pr-2">{{ charCount }}/{{ limit }}</div>
      </div>

      <!-- Title + Editor -->
      <div class="p-4">
        <input v-model="title" type="text" class="title-editor" placeholder="Title" />
        <EditorContent :editor="editor" class="editor-content" />
      </div>

      <div class="flex justify-end gap-2 p-3 border-t bg-white">
        <button class="btn-secondary" type="button">Preview</button>
        <button class="btn-primary" type="button" @click="saveCase">Save</button>
      </div>
    </div>
  </div>
</template>

<script>
import Swal from "sweetalert2";
import StarterKit from "@tiptap/starter-kit";
import { Editor, EditorContent } from "@tiptap/vue-3";
import Document from "@tiptap/extension-document";
import { Color } from "@tiptap/extension-color";
import Dropcursor from "@tiptap/extension-dropcursor";
import Image from "@tiptap/extension-image";
import Paragraph from "@tiptap/extension-paragraph";
import Text from "@tiptap/extension-text";
// import TextStyle from "@tiptap/extension-text-style";
import { TextStyle } from '@tiptap/extension-text-style'

import Link from "@tiptap/extension-link";
import axios from "axios";

const baseUrl = import.meta.env.VITE_APP_API_BASE_URL;

export default {
  components: {
    EditorContent,
  },
  props: {},
  data() {
    return {
      blogId: null,
      imageUploading: false,
      savingBlog: false,
      editorContent: "",
      editor: null,
      blogImage: null,
      blogTitle: "",
      blogContent: "",
    };
  },
  methods: {
      setHeading(level) {
    if (!this.editor) return
    this.editor.chain().focus().toggleHeading({ level }).run()
  },
  triggerImage() {
    this.$refs.fileInput?.click()
  },

  // keep your existing methods:
  async handleImageUpload(event) { /* ... */ },

    addImage(event) {
      event.preventDefault();
      this.$refs.imageInput.click();
    },
    async handleImageUpload(event) {
      try {
        this.imageUploading = true;
        const file = event.target.files[0];
        if (!file) return;

        // Check if the selected file is of an allowed format
        const allowedFormats = ["jpg", "jpeg", "png", "gif"];
        const fileExtension = file.name.split(".").pop().toLowerCase();
        if (!allowedFormats.includes(fileExtension)) {
          alert(
            "Invalid image format. Allowed formats are: JPG, JPEG, PNG, GIF.",
          );
          this.imageUploading = false;
          return;
        }

        const formData = new FormData();
        formData.append("image", file);

        const response = await this.$api.post(
          "/api/v1/blog/upload_image",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          },
        );

        if (response.status === 200) {
          const imageUrl = response.data.image_url;
          this.blogImage = imageUrl;
          this.editor.chain().focus().setImage({ src: imageUrl }).run();
        } else {
          alert("Failed to upload image. Please try again.");
        }
      } catch (error) {
        console.error("An error occurred while uploading the image:", error);

        // Check if the error response contains "Could not validate credentials"
        if (
          error.response &&
          error.response.data.detail === "Could not validate credentials"
        ) {
          // Show SweetAlert2 message
          Swal.fire({
            icon: "error",
            title: "Authentication Error",
            text: "Could not validate credentials. Please log in and try again.",
          });
        } else {
          alert(
            "An error occurred while uploading the image. Please try again.",
          );
        }
      } finally {
        this.imageUploading = false;
      }
    },
    async saveCase() {
      // Check if the blog title and content are valid before saving
      if (
        !this.mailTitle ||
        !this.editor.getHTML() ||
        this.editor.getHTML() === "Add content here.."
      ) {
        alert("Please fill in the blog title and content before saving.");
        return;
      }

      // Prompt for meta title and meta description using Swal2
      const { value: formValues } = await Swal.fire({
        title: "Enter Meta Information <br/>(for SEO)",
        html: `
          <input id="meta-title" class="form-control mb-2" placeholder="Meta Title">
          <textarea id="meta-description" class="form-control" placeholder="Meta Description" rows="3"></textarea>
        `,
        focusConfirm: false,
        preConfirm: () => {
          return [
            document.getElementById("meta-title").value,
            document.getElementById("meta-description").value,
          ];
        },
      });

      // Check if formValues is populated
      if (formValues && formValues[0] && formValues[1]) {
        this.savingBlog = true;
        this.blogContent = this.editor.getHTML();

        const formData = new FormData();
        formData.append("Title", this.mailTitle);
        formData.append("Content", this.blogContent);
        formData.append("main_image_url", this.blogImage); // Assuming you have a blog image
        formData.append("meta_title", formValues[0]); // Add meta title to form data
        formData.append("meta_description", formValues[1]); // Add meta description to form data

        try {
          // Make the PUT request to update the blog using the edit endpoint with blog ID
          const response = await this.$api.put(
            `/api/v1/blog/edit/${this.blogId}`,
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            },
          );

          setTimeout(() => {
            alert("Blog post updated successfully!");
            this.savingBlog = false;
          }, 1000);
        } catch (error) {
          alert("Failed to update the blog. Please try again later.");
          this.savingBlog = false;
        }
      } else {
        // If the user didn't fill in the meta info
        alert("Please provide both meta title and meta description.");
      }
    },
  },

  mounted() {
    this.blogId = this.$route.query.blog_id;
    if (this.blogId) {
      axios
        .get(`${baseUrl}/api/v1/blog/get_blog_content_by_id/${this.blogId}`)
        .then((response) => {
          console.log(response.data.data.Title);
          this.editorContent = response.data.data.Content;
          this.mailTitle = response.data.data.Title;
          this.blogImage = response.data.data.main_image_url;

          // Initialize the editor with fetched content
          this.editor = new Editor({
            extensions: [
              StarterKit,
              Document,
              Paragraph,
              Text,
              Image,
              Dropcursor,
            ],
            content: this.editorContent,
          });
        })
        .catch((error) => {
          console.error("Error fetching blog content:", error);
        });
    } else {
      this.editor = new Editor({
        extensions: [
          StarterKit,
          Document,
          Paragraph,
          Text,
          TextStyle,
          Color,
          Image,
          Dropcursor,
          Link.configure({ openOnClick: false }),
        ],
        content: "Add content here..",
      });
    }
  },
  beforeUnmount() {
    this.editor.destroy();
  },
};
</script>

<style lang="scss">
/* Basic editor styles */

.tiptap {
  > * + * {
    margin-top: 0.75em;
  }

  ul,
  ol {
    padding: 0 1rem;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    line-height: 1.1;
  }

  code {
    background-color: rgba(#616161, 0.1);
    color: #616161;
  }

  pre {
    color: #fff;
    font-family: "JetBrainsMono", monospace;
    padding: 0.75rem 1rem;
    border-radius: 0.5rem;

    code {
      color: inherit;
      padding: 0;
      background: none;
      font-size: 0.8rem;
    }
  }

  img {
    max-width: 100%;
    height: auto;
  }

  blockquote {
    padding-left: 1rem;
  }

  hr {
    border: none;
    margin: 2rem 0;
  }
}

/* Style for the editor content */
/* Remove border and style title input */
.title-editor {
  border: none; /* Remove border */
  width: 100%;
  margin-left: 5px;
  padding: 7px; /* Adjust padding */
  font-size: 20px; /* Adjust font size */
  color: #24292e; /* Adjust text color */
  background-color: #f6f8fa;
}
input {
  /* Add your desired border style */
  padding: 8px; /* Add padding to improve appearance */
}

/* Style to remove border when the input field is focused */
input:focus {
  outline: none; /* Remove default focus outline */
  border-color: transparent; /* Set border color to transparent */
  box-shadow: none; /* Remove any box shadow */
}

/* Remove border and style editor content */
.editor-content {
  border: none; /* Remove border */
  /* Add border radius */
  padding: 10px; /* Adjust padding */
  min-height: 300px;
  margin-left: 5px;
  font-size: 16px; /* Adjust font size */
  color: #24292e; /* Adjust text color */
  background-color: #f6f8fa; /* Adjust background color */
  width: 100%;
}

/* Adjust button style to match GitHub's style */
.editor-button {
  font-size: inherit;
  font-family: inherit;
  margin: 10px; /* Adjust margin */
  border: 2px solid rgba(0, 0, 0, 0);
  background-color: #f6f8fa; /* Adjust background color */
  color: #24292e; /* Adjust text color */
}
.editor-box {
  margin-bottom: 20px;
  border: 1px solid #ccc;
}
.editor_img {
  width: 18px;
}
/* Hover effect for buttons */
.editor-button:hover {
  background-color: #0366d6; /* Adjust background color on hover */
  color: #fff; /* Adjust text color on hover */
}

/* Adjust button styles for wide button */
.wide-button {
  width: 80px;
}

/* Main container styles */
.blogsCreat_main {
  margin-top: 400px;
  height: auto;
  margin-bottom: 100px;
  width: 60%;
  position: relative;
}

/* Responsive styles for smaller screens */
@media screen and (max-width: 600px) {
  .main {
    width: 85%;
  }
}

/* Add this CSS to your global stylesheet or within a <style> tag in your component */
.swal2-responsive-popup {
  max-width: 100%; /* Ensure popup doesn't exceed screen width */
  width: auto;
  padding: 1rem; /* Add some padding for better appearance */
}

.swal2-responsive-input {
  width: 100%; /* Make the input fields full-width */
  box-sizing: border-box; /* Ensure padding doesn't overflow the input */
}
</style>