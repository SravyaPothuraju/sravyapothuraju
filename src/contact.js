import emailjs from "@emailjs/browser";

export const sendContactEmail = async (formData) => {
  try {
    const response = await emailjs.send(
      "service_s8yzl3z",     // replace
      "leh5Ao3Q560yKcRIp",    // replace
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      "leh5Ao3Q560yKcRIp"      // replace
    );

    return { success: true, response };
  } catch (error) {
    console.error("Email sending failed:", error);
    return { success: false, error };
  }
};
