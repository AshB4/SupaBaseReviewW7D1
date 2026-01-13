
const supabaseUrl = "https://ffcfrcrmkkugsqvnhqba.supabase.co";
const supabaseKey = "sb_publishable_BcWEhQ3cpIL2ucf2PyHDzA_A6x-BiM0";
const client = supabase.createClient(supabaseUrl, supabaseKey);

const form = document.getElementById("email-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
	e.preventDefault();

	const email = document.getElementById("email").value;
	const interest_message = document.getElementById("interest_message").value;

	const { error } = await client
		.from("email_form")
		.insert([{ email, interest_message }]);

	if (error) {
		status.textContent = "There was an error submitting the form.";
	} else {
		status.textContent = "Thank you for your submission!";
		form.reset();
	}
});
