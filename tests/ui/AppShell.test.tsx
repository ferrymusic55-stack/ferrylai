import { fireEvent, render, screen } from "@testing-library/react";
import App from "../../src/App";

describe("App shell", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/");
  });

  it("renders minimal persistent UI without showing all navigation by default", () => {
    render(<App />);

    expect(screen.getByRole("button", { name: "Go home" })).toHaveTextContent("Ferry Lai");
    expect(
      screen.getByRole("heading", {
        name: "Sonic branding for brands, artists, games, and live culture."
      })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
    expect(screen.getByText("Sonic Branding / Music Director")).toBeInTheDocument();
    expect(screen.getByLabelText("Chapter progress 13%")).toBeInTheDocument();
    expect(document.querySelector(".minimal-hud__progress-fill")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Open contact panel" })).toBeInTheDocument();
    expect(document.querySelector(".minimal-hud__scroll-hint--down")).toBeTruthy();
  });

  it("opens the chapter menu only when requested", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    expect(screen.getByText("Luxury Ritual")).toBeInTheDocument();
    expect(screen.getByText("Game Worlds")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close menu" })).toBeInTheDocument();
  });

  it("opens the chapter matching the current hash", () => {
    window.history.replaceState(null, "", "/#origin");

    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: "Sonic branding for brands, artists, games, and live culture."
      })
    ).toBeInTheDocument();
  });

  it("switches chapters from the menu and closes the menu", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.click(screen.getByRole("link", { name: /02 Luxury Ritual/i }));

    expect(screen.getByRole("heading", { name: "Sound as a premium reveal." })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Close menu" })).not.toBeInTheDocument();
    expect(window.location.hash).toBe("#luxury-ritual");
  });

  it("advances to the next chapter from the minimal hud", () => {
    window.history.replaceState(null, "", "/#origin");

    render(<App />);

    fireEvent.wheel(screen.getByTestId("experience-shell"), { deltaY: 120 });

    expect(
      screen.getByRole("heading", { name: "Sound as a premium reveal." })
    ).toBeInTheDocument();
    expect(window.location.hash).toBe("#luxury-ritual");
  });

  it("returns home from the identity button", () => {
    window.history.replaceState(null, "", "/#ai-music-systems");

    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Go home" }));

    expect(window.location.hash).toBe("#origin");
    expect(
      screen.getByRole("heading", {
        name: "Sonic branding for brands, artists, games, and live culture."
      })
    ).toBeInTheDocument();
  });

  it("uses back to top on the final chapter", () => {
    window.history.replaceState(null, "", "/#credits-wall");

    render(<App />);

    expect(document.querySelector(".minimal-hud__scroll-hint--up")).toBeTruthy();

    fireEvent.wheel(screen.getByTestId("experience-shell"), { deltaY: 120 });

    expect(window.location.hash).toBe("#origin");
    expect(
      screen.getByRole("heading", {
        name: "Sonic branding for brands, artists, games, and live culture."
      })
    ).toBeInTheDocument();
  });

  it("keeps the credits wall focused on the plaque finale", () => {
    window.history.replaceState(null, "", "/#credits-wall");

    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: "Selected proof, long-term collaborators, and cultural platforms."
      })
    ).toBeInTheDocument();
    expect(screen.getAllByLabelText("Focus Rolls-Royce").length).toBeGreaterThan(0);
    expect(screen.getAllByLabelText("Focus Hong Kong Philharmonic").length).toBeGreaterThan(0);
    expect(document.querySelector(".chapter-case-media--ribbon-wall")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Expand contact panel" })).not.toBeInTheDocument();
  });

  it("opens contact concierge with scripted collaboration guidance", async () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Open contact panel" }));

    expect(
      screen.getByText(
        "I can help with collaborations, budget range, process, and the fastest way to reach Ferry directly."
      )
    ).toBeInTheDocument();
    expect(await screen.findByRole("button", { name: "Project fit" })).toBeInTheDocument();
    expect(await screen.findByRole("button", { name: "Budget range" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Contact Ferry" }));

    expect(screen.getByText("Xiaohongshu")).toBeInTheDocument();
    expect(screen.getByText("WeChat")).toBeInTheDocument();
    expect(screen.getByAltText("Ferry Lai Xiaohongshu contact card")).toBeInTheDocument();
    expect(screen.getByAltText("Ferry Lai WeChat contact QR")).toBeInTheDocument();
    expect(await screen.findByRole("link", { name: "info@trimusic.cn" })).toBeInTheDocument();
  });

  it("opens a media viewer when a case image is clicked", () => {
    render(<App />);

    fireEvent.click(screen.getByLabelText("Focus Ferry Lai"));
    fireEvent.click(document.querySelector(".chapter-case-media__open-hit") as HTMLElement);

    const viewer = screen.getByLabelText("Ferry Lai viewer");
    expect(viewer).toBeInTheDocument();
    expect(viewer.querySelector('img[alt="Ferry Lai"]')).toBeTruthy();
  });

  it("navigates to the next chapter on wheel down", () => {
    window.history.replaceState(null, "", "/#origin");

    render(<App />);

    fireEvent.wheel(screen.getByTestId("experience-shell"), { deltaY: 120 });

    expect(window.location.hash).toBe("#luxury-ritual");
  });

  it("navigates to the previous chapter on wheel up", () => {
    window.history.replaceState(null, "", "/#music-production");

    render(<App />);

    fireEvent.wheel(screen.getByTestId("experience-shell"), { deltaY: -120 });

    expect(window.location.hash).toBe("#game-worlds");
  });
});
