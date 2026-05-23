import React, { useState, useRef } from 'react';
import { sendEmail } from '../services/email.servise';
import { Toaster } from "react-hot-toast";
import { Editor } from '@tinymce/tinymce-react';
import toast from "react-hot-toast";
  
  function EmailSender() {
    const[emailData,setEmailData] = useState({
      to:"",
      subject:"",
      message:"",
    });

    const editorRef = useRef(null);

    function handleFieldChange(event,name){
      setEmailData({...emailData,[name]:event.target.value});

    };

    async function handleSubmit(event){
  event.preventDefault();

  if (emailData.to === '' || emailData.subject === '' || emailData.message === '') {
    const errorNotify = () => toast.error('Something went wrong invalid field!');
    toast.error("Invalid fields:- ");
    errorNotify();
    return;   // <--- VERY IMPORTANT
  }

  try {
    await sendEmail(emailData);
    toast.success("email send successfully...!!!");
    toast.success("Send another one.");

    editorRef.current.setContent("");
  } catch (error) {
    console.log(error);
    toast.error("email not sending...");
  }

  console.log(emailData);
};

  return (
    
    <div className="w-full min-h-screen flex justify-center items-center bg-gray-100 px-4">
  <div className="email_card w-full sm:w-3/4 md:w-2/3 lg:w-1/3 p-6 rounded-2xl border shadow-lg bg-white transition-all duration-300">
    <h1 className="text-gray-900 text-3xl font-semibold text-center mb-2">
      Email Sender
    </h1>
    <p className="text-gray-600 text-center mb-6 text-sm sm:text-base">
      Send an email to your favorite person with your app.
    </p>

    <form onSubmit={handleSubmit} className="space-y-4">
      {/* To */}
      <div>
        <label
          htmlFor="to"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          To :-
        </label>
        <input
          value={emailData.to}
          onChange={(event) => handleFieldChange(event, "to")}
          type="email"
          id="to"
          className="w-full bg-gray-50 border border-gray-300 text-gray-800 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 px-3 py-2 shadow-sm"
          placeholder="Enter recipient email"
          required
        />
      </div>
      
      {/* Subject */}
      <div>
        <label
          htmlFor="subject"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Subject :-
        </label>
        <input
          value={emailData.subject}
          onChange={(event) => handleFieldChange(event, "subject")}
          type="text"
          id="subject"
          className="w-full bg-gray-50 border border-gray-300 text-gray-800 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 px-3 py-2 shadow-sm"
          placeholder="Enter subject"
          required
        />
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Message :-
        </label>
        {/*<textarea
          value={emailData.message}
          onChange={(event) => handleFieldChange(event, "message")}
          id="message"
          rows="6"
          className="w-full bg-gray-50 border border-gray-300 text-gray-800 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 p-3 shadow-sm resize-none"
          placeholder="Write your message here..."
          required
        ></textarea>*/}
        <Editor
        onInit={(evt, editor) => editorRef.current = editor}
      apiKey='a4279d8qeq1se2n7jb1ubl0o0cgbdhfxjlvdly1izpojl268'
      onEditorChange={event=>{
        setEmailData({...emailData,'message':editorRef.current.getContent()})  
      }}
      init={{
        plugins: 'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount',
        toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat',
      }}
      initialValue="Welcome to TinyMCE!"
    />
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
        <button
          type="submit"
          className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 w-full sm:w-auto"
        >
          Send Email
        </button>
        <button
          type="button"
          onClick={() =>
            setEmailData({ to: "", subject: "", message: "" })
          }
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 w-full sm:w-auto"
        >
          Clear
        </button>
      </div>
    </form>
  </div>
</div>
  );
}

export default EmailSender;

