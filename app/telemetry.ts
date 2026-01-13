"use client";

import { trace } from "@opentelemetry/api";
import { WebTracerProvider } from "@opentelemetry/sdk-trace-web";
import { BatchSpanProcessor } from "@opentelemetry/sdk-trace-web";
import { ConsoleSpanExporter } from "@opentelemetry/sdk-trace-web";
import { ZoneContextManager } from "@opentelemetry/context-zone";

let isInitialized = false;

export function initTelemetry() {
  if (isInitialized || typeof window === "undefined") {
    return;
  }

  const provider = new WebTracerProvider();

  // Using ConsoleSpanExporter for demo - you can see traces in browser console
  // In production, replace with OTLPTraceExporter pointing to your collector
  const exporter = new ConsoleSpanExporter();
  const spanProcessor = new BatchSpanProcessor(exporter);

  // The WebTracerProvider extends BasicTracerProvider which has addSpanProcessor
  // TypeScript may not see it, so we'll access it directly
  if (
    "addSpanProcessor" in provider &&
    typeof provider.addSpanProcessor === "function"
  ) {
    provider.addSpanProcessor(spanProcessor);
  }

  // Register the provider globally
  provider.register({
    contextManager: new ZoneContextManager(),
  });

  isInitialized = true;
  console.log("✅ OpenTelemetry initialized - traces will appear in console");
}

export function logEvent(
  eventName: string,
  attributes?: Record<string, string | number>
) {
  const tracer = trace.getTracer("ipsummer-frontend");
  const span = tracer.startSpan(eventName, {
    attributes: attributes || {},
  });

  span.end();
  console.log(`📊 Event logged: ${eventName}`, attributes);
}
