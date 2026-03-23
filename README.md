# Petshop Challenge – TypeScript (Pricing Engine & Selection System)

## Overview

This project implements a solution to determine the best petshop based on service cost and distance, given a set of inputs (date and number of pets by size). While the original problem is simple, this implementation focuses on **software engineering quality**, emphasizing **extensibility, maintainability, and clear separation of concerns**.

The system evolved from a basic price table model into a **flexible pricing engine**, capable of handling multiple pricing strategies and modifiers in a composable way.

---

## Problem

Given:

* A date
* A number of small and large pets
* Multiple petshops with different pricing rules

The system must:

1. Calculate the total cost of services per petshop
2. Select the best petshop based on:

   * Lowest total price
   * Shortest distance (tie-breaker)

---

## Key Design Decisions

### 1. Pricing as Behavior (Not Static Data)

Instead of modeling prices as static structures (e.g., weekday/weekend tables), the system models pricing as **functions of context**:

```ts
type PriceStrategy = (context: PricingContext) => number;
```

This allows:

* Flexible pricing rules
* Easy composition of modifiers
* Elimination of complex conditional logic

---

### 2. Base Price + Modifiers

Each service defines:

* A **base pricing strategy** (e.g., fixed, by size)
* Optional **modifiers** (e.g., weekend tax, quantity discount, VIP discount)

Example JSON input:

```json
{
  "title": "Dog Bath",
  "pricing": {
    "type": "by-size",
    "prices": { "small": 20, "big": 40 },
    "modifiers": [
      {
        "type": "weekend-tax",
        "rules": { "weekend": true, "discount": 20 }
      }
    ]
  }
}
```

This is normalized into a composed function at runtime.

---

### 3. Normalization Layer

All raw JSON input is transformed into executable domain logic through a **normalization step**:

* Converts declarative pricing into functions
* Applies modifiers via composition
* Isolates all pricing complexity in one place

---

### 4. Separation of Responsibilities

The project is organized by responsibility:

```
src/
 ├── application/     → Use case orchestration
 ├── domain/          → Types and normalization logic
 ├── pricing/         → Cost calculation
 ├── selection/       → Ranking strategies
 ├── utils/           → Helpers
 └── __tests__/       → Unit tests
```

---

### 5. Functional Core

Core logic is implemented using **pure functions**:

* Pricing strategies
* Cost calculations
* Selection logic

This ensures:

* Predictability
* Testability
* Low coupling

---

### 6. Strategy Pattern for Selection

The selection of the best petshop is abstracted via a strategy:

```ts
type RankingStrategy<T> = (entries: { item: T; score: number }[]) => T;
```

Current implementation:

* `CheapestThenClosest`

This allows easy extension to new selection criteria.

---

### 7. Generic Abstraction (TypeScript)

The system uses generics where appropriate, for example:

```ts
function findBest<T>(
  items: T[],
  evaluator: (item: T) => number,
  strategy: RankingStrategy<T>,
): T
```

This makes the selection logic reusable beyond petshops.

---

## Testing Strategy

Tests focus on **business rules and critical behavior**, not implementation details.

Covered areas:

* Date classification (weekday/weekend)
* Service cost calculation
* Petshop cost aggregation
* Selection and tie-breaking logic
* Pricing normalization and modifiers
* Generic abstraction behavior

Tests are organized by responsibility:

```
__tests__/
 ├── utils.test.ts
 ├── pricing.test.ts
 ├── normalize.test.ts
 ├── selection.test.ts
 └── application.test.ts
```

---

## Concepts Covered

This project demonstrates:

### TypeScript

* Strict typing (no `any`)
* Union types and discriminated unions
* Generics with meaningful constraints
* Type-safe functional patterns

### Software Design

* Separation of concerns
* Single Responsibility Principle
* Open/Closed Principle (extensible pricing rules)
* Strategy Pattern
* Functional composition

### Architecture

* Domain-driven structure (lightweight DDD)
* Isolation of business rules from infrastructure
* Clear module boundaries

### Functional Programming

* Pure functions
* Function composition
* Immutable data flow

### Testing

* Unit testing focused on invariants
* Testing behavior, not implementation
* Coverage of critical business logic
* Edge case validation

---

## Extensibility

The system is designed to easily support:

* New pricing types (e.g., time-based pricing)
* New modifiers (e.g., promotions, seasonal discounts)
* New selection strategies (e.g., fastest service, rating-based)
* Additional service parameters (e.g., pet breed, service duration)

All without modifying existing core logic.

---

## How to Run

### Install dependencies

```bash
npm install
```

### Run tests

```bash
npm test
```

### Execute application

```bash
npm start
```

---

## Final Notes

This implementation intentionally goes beyond the minimal solution to demonstrate:

* Thoughtful modeling of real-world variability
* Clean and maintainable architecture
* Proper use of TypeScript for safety and clarity

The goal is not just to solve the problem, but to show how the solution would scale in a real system.
