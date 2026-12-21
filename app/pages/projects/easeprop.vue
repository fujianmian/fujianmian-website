<script setup lang="ts">
import { profile } from "~/data/profile";
import { propEase } from "~/data/projects";

const title = "PropEase | ASP.NET Core Property Management System";
const description = "See how PropEase uses ASP.NET Core, PostgreSQL and AWS Lambda to handle rent payments and confirm document uploads.";

useSeoMeta({
  title,
  description,
  ogTitle: `${title} · ${profile.name}`,
  ogDescription: description,
});
</script>

<template>
  <ProjectCaseStudy :project="propEase" title="PropEase — a property management system project" class="backend-project-page">
    <section>
      <h2>My role in the AWS integration</h2>
      <p>I took the lead on setting up AWS services and integrating them with our ASP.NET Core application. I wrote Lambda functions and configured settings for our EC2 Auto Scaling group. I used AWS X-Ray to trace requests and CloudWatch to monitor errors and trigger alerts.</p>
    </section>

    <section>
      <h2>How a rent payment reaches the database</h2>
      <p>When a tenant starts a rent payment, the app creates or reuses a pending record in PostgreSQL and opens Stripe Checkout. In the serverless workflow, a Stripe payment event triggers a .NET Lambda function via Amazon EventBridge. The function updates the payment record, so the backend can confirm the payment even if the tenant closes the checkout tab before returning to the site.</p>

      <ol class="payment-flow" aria-label="Rent payment workflow">
        <li><strong>ASP.NET Core</strong> <span>Prepare the pending rent payment.</span></li>
        <li><strong>Stripe Checkout</strong> <span>Handle the card payment.</span></li>
        <li><strong>Amazon EventBridge</strong> <span>Route the Stripe event to Lambda.</span></li>
        <li><strong>.NET Lambda</strong> <span>Update the payment status in PostgreSQL.</span></li>
      </ol>
    </section>

    <section>
      <h2>Confirming a document upload</h2>
      <p>When a document reaches Amazon S3, a Node.js Lambda function calls the ASP.NET Core application to confirm the upload. The payment handler updates PostgreSQL directly, while the upload handler reports back to the web application.</p>
      <TechList :items="propEase.tech" />
    </section>
  </ProjectCaseStudy>
</template>

<style scoped>
.payment-flow {
  margin: 1rem 0 0;
  padding: .65rem 1rem .65rem 2.1rem;
  border: 1px solid var(--line-strong);
  border-radius: .4rem;
  background: var(--surface);
}

.payment-flow li { padding-block: .45rem; }
.payment-flow li + li { border-top: 1px solid var(--line); }
.payment-flow strong { color: var(--text); }
.payment-flow span { display: block; color: var(--muted); }
</style>
