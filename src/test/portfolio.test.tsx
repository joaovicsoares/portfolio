import { describe, it, expect, beforeAll } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "@/App";

beforeAll(() => {
  class MockIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  Object.defineProperty(window, "IntersectionObserver", {
    writable: true,
    configurable: true,
    value: MockIntersectionObserver,
  });
});

describe("Portfolio João Victor Soares", () => {
  it("renders all required sections, stack items, featured projects, and direct links in PT-BR by default", () => {
    render(<App />);

    // Hero & Name
    expect(screen.getAllByText(/João Victor Soares/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Sistemas web e APIs sob medida/i)).toBeInTheDocument();

    // About (full stack since 2025)
    expect(screen.getByText(/desenvolvedor full stack desde 2025/i)).toBeInTheDocument();

    // Stack headings + n8n/IA as complement
    const expectedStack = [
      "C# / .NET",
      "React / TypeScript",
      "Node.js",
      "Python",
      "SQL Server / PostgreSQL",
      "Docker",
      "APIs REST",
      "n8n / IA",
    ];
    for (const tech of expectedStack) {
      expect(screen.getByRole("heading", { name: tech })).toBeInTheDocument();
    }
    expect(screen.getAllByText("Complemento").length).toBeGreaterThan(0);

    // 3 Featured projects
    expect(screen.getByRole("heading", { name: "SSO .NET" })).toBeInTheDocument();
    expect(screen.getByText(/113 commits/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "App-Financas" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "templateDespachante" })).toBeInTheDocument();

    // How I Work steps
    expect(screen.getByRole("heading", { name: "Escopo por escrito" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { name: "Entrega por etapas" }).length).toBeGreaterThan(0);
    expect(screen.getByRole("heading", { name: "Comunicação assíncrona" })).toBeInTheDocument();

    // WhatsApp & GitHub links
    const links = screen.getAllByRole("link");
    const hasWhatsApp = links.some((a) => a.getAttribute("href")?.includes("wa.me/5547984826040"));
    const hasGitHub = links.some((a) => a.getAttribute("href") === "https://github.com/joaovicsoares");
    expect(hasWhatsApp).toBe(true);
    expect(hasGitHub).toBe(true);
  });

  it("supports switching language between PT and EN", () => {
    render(<App />);
    const switchBtns = screen.getAllByRole("button", { name: /Switch language to English/i });
    fireEvent.click(switchBtns[0]);
    expect(screen.getByText(/Custom web systems and APIs/i)).toBeInTheDocument();
  });
});
