import { ChatGroq } from "@langchain/groq";
import { SystemPrompt } from "./prompt";
import { HumanMessage } from "langchain";
import { classifierResponseSchema } from "../lib/zod-schema";
import { Category } from "../generated/prisma/browser";
import { success } from "zod";

const model = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  temperature: 0,
  maxRetries: 2,
  apiKey: process.env.GROQ_API_KEY,
});

export async function startClassifier(
  emailId: string,
  title: string,
  body: string,
  id: string,
) {
  try {
    console.log(
      "incomming request to classifier ",
      emailId,
      " ",
      title,
      " ",
      body,
    );
    const modelWithStructuredOutput = model.withStructuredOutput(
      classifierResponseSchema,
    );
    const m = [
      SystemPrompt,
      new HumanMessage(`email is : ${JSON.stringify(emailId)}\n
         title : ${JSON.stringify(title)}
         body: ${JSON.stringify(body)} \n
        `),
    ];
    const response = await modelWithStructuredOutput.invoke(m);
    console.log(`response is  `, JSON.stringify(response));

    return {
      success: true,
      id: id,
      category: response.Category,
      priority: response.priority,
    };
  } catch (error) {
    console.log("error ", error);
    return {
      success: false,
      id: id,
    };
  }
}
