import { render, screen } from "@/utils/test-utils/customRender";
import HomeContent from "../HomeContent";

test("smoke test", () => {
  render(<HomeContent />);
  expect(screen.getByText(/Crée ton Bingo/i)).toBeInTheDocument();
});
