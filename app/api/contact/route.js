export async function POST(request) {
  try {
    const data = await request.json();
    const { name, email, message, budget, projectType } = data;

    if (!name || !email || !message) {
      return Response.json(
        { message: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValidEmail) {
      return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
    }

    return Response.json({
      message: "Thanks, your inquiry is valid and ready to send.",
      submission: {
        name,
        email,
        projectType: projectType || "General inquiry",
        budget: budget || "Flexible",
        message
      }
    });
  } catch {
    return Response.json(
      { message: "Something went wrong while processing the form." },
      { status: 500 }
    );
  }
}
