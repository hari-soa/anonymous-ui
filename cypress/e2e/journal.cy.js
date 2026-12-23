const entry = {
  id: 1,
  title: "Night bus",
  content: "The city looked kinder.",
  createdAt: "2026-12-07T20:12:00.000Z",
};

describe("Ghosary", () => {
  beforeEach(() => {
    cy.intercept("GET", "/api/entries*", { entries: [entry], nextCursor: null });
    cy.visit("/");
  });

  it("shows the journal and opens an entry", () => {
    cy.contains("h1", "Ghosary").should("be.visible");
    cy.contains("December 2026").should("be.visible");
    cy.contains("button", "Read").click();
    cy.get("dialog[open]").should("contain", "The city looked kinder.");
  });

  it("publishes a new entry", () => {
    cy.intercept("POST", "/api/entries", {
      statusCode: 201,
      body: { ...entry, id: 2, title: "A quiet day" },
    }).as("publish");

    cy.contains("button", "Write").click();
    cy.get("dialog[open] input").type("A quiet day");
    cy.get("dialog[open] textarea").type("Nothing happened, and it was lovely.");
    cy.contains("button", "Publish").click();
    cy.wait("@publish").its("request.body.title").should("eq", "A quiet day");
    cy.contains("A quiet day").should("be.visible");
  });
});
