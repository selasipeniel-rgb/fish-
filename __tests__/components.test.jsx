import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import {
  Badge,
  Card,
  MetricCard,
  SectionHead,
  Btn,
  ProgressBar,
  Modal,
  FormRow,
  Sel,
  Tabs,
  Sparkline,
} from "../fish_farm_manager";

/* ═══════════════════════════════════════════════════════════════
   Badge
═══════════════════════════════════════════════════════════════ */
describe("Badge", () => {
  it("renders children text", () => {
    render(<Badge>Active</Badge>);
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("uses blue color by default", () => {
    const { container } = render(<Badge>Test</Badge>);
    const span = container.querySelector("span");
    expect(span.style.background).toBe("rgb(219, 234, 254)");
    expect(span.style.color).toBe("rgb(30, 64, 175)");
  });

  it("applies green color scheme", () => {
    const { container } = render(<Badge color="green">OK</Badge>);
    const span = container.querySelector("span");
    expect(span.style.background).toBe("rgb(220, 252, 231)");
    expect(span.style.color).toBe("rgb(22, 101, 52)");
  });

  it("applies red color scheme", () => {
    const { container } = render(<Badge color="red">Error</Badge>);
    const span = container.querySelector("span");
    expect(span.style.background).toBe("rgb(254, 226, 226)");
    expect(span.style.color).toBe("rgb(153, 27, 27)");
  });

  it("applies yellow color scheme", () => {
    const { container } = render(<Badge color="yellow">Warning</Badge>);
    const span = container.querySelector("span");
    expect(span.style.background).toBe("rgb(254, 249, 195)");
    expect(span.style.color).toBe("rgb(146, 64, 14)");
  });

  it("applies purple color scheme", () => {
    const { container } = render(<Badge color="purple">Special</Badge>);
    const span = container.querySelector("span");
    expect(span.style.background).toBe("rgb(237, 233, 254)");
    expect(span.style.color).toBe("rgb(91, 33, 182)");
  });

  it("applies gray color scheme", () => {
    const { container } = render(<Badge color="gray">Inactive</Badge>);
    const span = container.querySelector("span");
    expect(span.style.background).toBe("rgb(243, 244, 246)");
    expect(span.style.color).toBe("rgb(55, 65, 81)");
  });

  it("falls back to blue for unknown color", () => {
    const { container } = render(<Badge color="orange">Fallback</Badge>);
    const span = container.querySelector("span");
    expect(span.style.background).toBe("rgb(219, 234, 254)");
    expect(span.style.color).toBe("rgb(30, 64, 175)");
  });
});

/* ═══════════════════════════════════════════════════════════════
   Card
═══════════════════════════════════════════════════════════════ */
describe("Card", () => {
  it("renders children content", () => {
    render(<Card><p>Card content</p></Card>);
    expect(screen.getByText("Card content")).toBeInTheDocument();
  });

  it("renders as a div element", () => {
    const { container } = render(<Card>content</Card>);
    expect(container.firstChild.tagName).toBe("DIV");
  });

  it("applies custom styles when provided", () => {
    const { container } = render(<Card style={{ marginTop: "10px" }}>styled</Card>);
    expect(container.firstChild.style.marginTop).toBe("10px");
  });
});

/* ═══════════════════════════════════════════════════════════════
   MetricCard
═══════════════════════════════════════════════════════════════ */
describe("MetricCard", () => {
  it("renders label and value", () => {
    render(<MetricCard label="Total Fish" value={500} />);
    expect(screen.getByText("Total Fish")).toBeInTheDocument();
    expect(screen.getByText("500")).toBeInTheDocument();
  });

  it("renders unit when provided", () => {
    render(<MetricCard label="Feed" value={200} unit="kg" />);
    expect(screen.getByText("kg")).toBeInTheDocument();
  });

  it("renders sub text when provided", () => {
    render(<MetricCard label="Stock" value={100} sub="~10 days left" />);
    expect(screen.getByText("~10 days left")).toBeInTheDocument();
  });

  it("does not render sub when not provided", () => {
    const { container } = render(<MetricCard label="Stock" value={100} />);
    const subDivs = container.querySelectorAll("div");
    const texts = Array.from(subDivs).map((d) => d.textContent);
    expect(texts.join("")).not.toContain("undefined");
  });

  it("applies custom color to value", () => {
    const { container } = render(
      <MetricCard label="Alert" value={5} color="#dc2626" />
    );
    const valueDiv = container.querySelectorAll("div")[2];
    expect(valueDiv.style.color).toBe("rgb(220, 38, 38)");
  });
});

/* ═══════════════════════════════════════════════════════════════
   SectionHead
═══════════════════════════════════════════════════════════════ */
describe("SectionHead", () => {
  it("renders the title", () => {
    render(<SectionHead title="5 ponds registered" />);
    expect(screen.getByText("5 ponds registered")).toBeInTheDocument();
  });

  it("renders the action element when provided", () => {
    render(
      <SectionHead
        title="Ponds"
        action={<button>Add Pond</button>}
      />
    );
    expect(screen.getByText("Add Pond")).toBeInTheDocument();
  });

  it("does not render action element when not provided", () => {
    const { container } = render(<SectionHead title="Ponds" />);
    expect(container.querySelectorAll("button")).toHaveLength(0);
  });
});

/* ═══════════════════════════════════════════════════════════════
   Btn
═══════════════════════════════════════════════════════════════ */
describe("Btn", () => {
  it("renders children text", () => {
    render(<Btn onClick={() => {}}>Click Me</Btn>);
    expect(screen.getByText("Click Me")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<Btn onClick={handleClick}>Submit</Btn>);
    fireEvent.click(screen.getByText("Submit"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders as a button element", () => {
    render(<Btn onClick={() => {}}>Test</Btn>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("applies primary variant styling", () => {
    const { container } = render(
      <Btn onClick={() => {}} variant="primary">
        Primary
      </Btn>
    );
    expect(container.querySelector("button").style.background).toBe("rgb(204, 251, 241)");
    expect(container.querySelector("button").style.color).toBe("rgb(15, 118, 110)");
  });

  it("applies danger variant styling", () => {
    const { container } = render(
      <Btn onClick={() => {}} variant="danger">
        Delete
      </Btn>
    );
    expect(container.querySelector("button").style.background).toBe("rgb(254, 226, 226)");
    expect(container.querySelector("button").style.color).toBe("rgb(153, 27, 27)");
  });

  it("defaults to outline variant", () => {
    const { container } = render(<Btn onClick={() => {}}>Default</Btn>);
    const btn = container.querySelector("button");
    // CSS vars are not resolved in jsdom, so check via cssText
    expect(btn.style.cssText).toContain("cursor: pointer");
  });
});

/* ═══════════════════════════════════════════════════════════════
   ProgressBar
═══════════════════════════════════════════════════════════════ */
describe("ProgressBar", () => {
  it("renders the progress bar container", () => {
    const { container } = render(<ProgressBar pct={50} />);
    const outer = container.firstChild;
    expect(outer.style.height).toBe("6px");
    expect(outer.style.overflow).toBe("hidden");
  });

  it("sets inner bar width to the given percentage", () => {
    const { container } = render(<ProgressBar pct={75} />);
    const inner = container.firstChild.firstChild;
    expect(inner.style.width).toBe("75%");
  });

  it("clamps width to 100% for values over 100", () => {
    const { container } = render(<ProgressBar pct={150} />);
    const inner = container.firstChild.firstChild;
    expect(inner.style.width).toBe("100%");
  });

  it("clamps width to 0% for negative values", () => {
    const { container } = render(<ProgressBar pct={-20} />);
    const inner = container.firstChild.firstChild;
    expect(inner.style.width).toBe("0%");
  });

  it("applies custom color", () => {
    const { container } = render(<ProgressBar pct={50} color="#dc2626" />);
    const inner = container.firstChild.firstChild;
    expect(inner.style.background).toBe("rgb(220, 38, 38)");
  });

  it("defaults to teal color", () => {
    const { container } = render(<ProgressBar pct={50} />);
    const inner = container.firstChild.firstChild;
    expect(inner.style.background).toBe("rgb(13, 148, 136)");
  });
});

/* ═══════════════════════════════════════════════════════════════
   Modal
═══════════════════════════════════════════════════════════════ */
describe("Modal", () => {
  it("renders title and children", () => {
    render(
      <Modal title="Add Pond" onClose={() => {}}>
        <p>Form content</p>
      </Modal>
    );
    expect(screen.getByText("Add Pond")).toBeInTheDocument();
    expect(screen.getByText("Form content")).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", () => {
    const handleClose = jest.fn();
    const { container } = render(
      <Modal title="Test" onClose={handleClose}>
        Content
      </Modal>
    );
    const closeBtn = container.querySelectorAll("button")[0];
    fireEvent.click(closeBtn);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when clicking the backdrop", () => {
    const handleClose = jest.fn();
    const { container } = render(
      <Modal title="Test" onClose={handleClose}>
        Content
      </Modal>
    );
    const backdrop = container.firstChild;
    fireEvent.click(backdrop);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("does not close when clicking inside the modal content", () => {
    const handleClose = jest.fn();
    render(
      <Modal title="Test" onClose={handleClose}>
        <p>Inner content</p>
      </Modal>
    );
    fireEvent.click(screen.getByText("Inner content"));
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("sets wider max-width when wide prop is true", () => {
    const { container } = render(
      <Modal title="Wide" onClose={() => {}} wide>
        Content
      </Modal>
    );
    const modalBox = container.firstChild.firstChild;
    expect(modalBox.style.maxWidth).toBe("620px");
  });

  it("sets narrower max-width when wide prop is false", () => {
    const { container } = render(
      <Modal title="Narrow" onClose={() => {}}>
        Content
      </Modal>
    );
    const modalBox = container.firstChild.firstChild;
    expect(modalBox.style.maxWidth).toBe("480px");
  });
});

/* ═══════════════════════════════════════════════════════════════
   FormRow
═══════════════════════════════════════════════════════════════ */
describe("FormRow", () => {
  it("renders label text", () => {
    render(
      <FormRow label="Pond Name">
        <input />
      </FormRow>
    );
    expect(screen.getByText("Pond Name")).toBeInTheDocument();
  });

  it("renders children input", () => {
    render(
      <FormRow label="Name">
        <input data-testid="input" />
      </FormRow>
    );
    expect(screen.getByTestId("input")).toBeInTheDocument();
  });

  it("spans 2 columns when span prop is truthy", () => {
    const { container } = render(
      <FormRow label="Notes" span>
        <textarea />
      </FormRow>
    );
    expect(container.firstChild.style.gridColumn).toBe("span 2");
  });

  it("does not span when span prop is falsy", () => {
    const { container } = render(
      <FormRow label="Name">
        <input />
      </FormRow>
    );
    expect(container.firstChild.style.gridColumn).toBe("");
  });
});

/* ═══════════════════════════════════════════════════════════════
   Sel
═══════════════════════════════════════════════════════════════ */
describe("Sel", () => {
  const options = [
    ["catfish", "Catfish"],
    ["tilapia", "Tilapia"],
    ["salmon", "Salmon"],
  ];

  it("renders all options", () => {
    render(<Sel value="catfish" onChange={() => {}} options={options} />);
    expect(screen.getByText("Catfish")).toBeInTheDocument();
    expect(screen.getByText("Tilapia")).toBeInTheDocument();
    expect(screen.getByText("Salmon")).toBeInTheDocument();
  });

  it("has the correct selected value", () => {
    render(<Sel value="tilapia" onChange={() => {}} options={options} />);
    const select = screen.getByRole("combobox");
    expect(select.value).toBe("tilapia");
  });

  it("calls onChange when selection changes", () => {
    const handleChange = jest.fn();
    render(<Sel value="catfish" onChange={handleChange} options={options} />);
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "salmon" },
    });
    expect(handleChange).toHaveBeenCalledWith("salmon");
  });

  it("renders correct number of option elements", () => {
    const { container } = render(
      <Sel value="catfish" onChange={() => {}} options={options} />
    );
    expect(container.querySelectorAll("option")).toHaveLength(3);
  });
});

/* ═══════════════════════════════════════════════════════════════
   Tabs
═══════════════════════════════════════════════════════════════ */
describe("Tabs", () => {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "ti-layout-dashboard" },
    { id: "ponds", label: "Ponds", icon: "ti-ripple" },
    { id: "feed", label: "Feed", icon: "ti-grain" },
  ];

  it("renders all tab labels", () => {
    render(<Tabs tabs={tabs} active="dashboard" onChange={() => {}} />);
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Ponds")).toBeInTheDocument();
    expect(screen.getByText("Feed")).toBeInTheDocument();
  });

  it("calls onChange with tab id when clicked", () => {
    const handleChange = jest.fn();
    render(<Tabs tabs={tabs} active="dashboard" onChange={handleChange} />);
    fireEvent.click(screen.getByText("Ponds"));
    expect(handleChange).toHaveBeenCalledWith("ponds");
  });

  it("renders correct number of buttons", () => {
    const { container } = render(
      <Tabs tabs={tabs} active="dashboard" onChange={() => {}} />
    );
    expect(container.querySelectorAll("button")).toHaveLength(3);
  });
});

/* ═══════════════════════════════════════════════════════════════
   Sparkline
═══════════════════════════════════════════════════════════════ */
describe("Sparkline", () => {
  it("returns null for empty data", () => {
    const { container } = render(<Sparkline data={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("returns null for single data point", () => {
    const { container } = render(<Sparkline data={[{ y: 10 }]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders an SVG for 2+ data points", () => {
    const data = [
      { y: 10 },
      { y: 20 },
      { y: 30 },
    ];
    const { container } = render(<Sparkline data={data} />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders a polyline element", () => {
    const data = [
      { y: 10 },
      { y: 20 },
      { y: 30 },
    ];
    const { container } = render(<Sparkline data={data} />);
    expect(container.querySelector("polyline")).toBeInTheDocument();
  });

  it("renders a circle at the last data point", () => {
    const data = [
      { y: 10 },
      { y: 20 },
      { y: 30 },
    ];
    const { container } = render(<Sparkline data={data} />);
    expect(container.querySelector("circle")).toBeInTheDocument();
  });

  it("applies custom color", () => {
    const data = [{ y: 10 }, { y: 20 }];
    const { container } = render(<Sparkline data={data} color="#ff0000" />);
    const polyline = container.querySelector("polyline");
    expect(polyline.getAttribute("stroke")).toBe("#ff0000");
  });

  it("applies custom width and height", () => {
    const data = [{ y: 10 }, { y: 20 }];
    const { container } = render(
      <Sparkline data={data} width={200} height={50} />
    );
    const svg = container.querySelector("svg");
    expect(svg.getAttribute("width")).toBe("200");
    expect(svg.getAttribute("height")).toBe("50");
  });

  it("returns null for null data", () => {
    const { container } = render(<Sparkline data={null} />);
    expect(container.firstChild).toBeNull();
  });
});
