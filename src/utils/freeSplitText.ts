// Free alternative to GSAP SplitText
export class FreeSplitText {
  public chars: HTMLElement[] = [];
  public words: HTMLElement[] = [];
  public lines: HTMLElement[] = [];
  private originalText: string;
  private element: HTMLElement;

  constructor(element: HTMLElement, options: any) {
    this.element = element;
    this.originalText = element.innerHTML;
    
    if (options.type.includes('words')) {
      this.splitWords();
    }
    if (options.type.includes('chars')) {
      this.splitChars();
    }
    if (options.type.includes('lines')) {
      this.splitLines(options.linesClass);
    }
  }

  private splitWords() {
    const text = this.element.textContent || '';
    const words = text.split(' ');
    this.element.innerHTML = '';
    
    words.forEach((word, index) => {
      const span = document.createElement('span');
      span.textContent = word;
      span.style.display = 'inline-block';
      this.element.appendChild(span);
      this.words.push(span);
      
      // Add space after word (except last)
      if (index < words.length - 1) {
        const space = document.createTextNode(' ');
        this.element.appendChild(space);
      }
    });
  }

  private splitChars() {
    const text = this.element.textContent || '';
    this.element.innerHTML = '';
    
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.display = 'inline-block';
      this.element.appendChild(span);
      this.chars.push(span);
    }
  }

  private splitLines(className?: string) {
    const spans = Array.from(this.element.querySelectorAll('span'));
    let lineTop = -1000;
    
    spans.forEach(span => {
      const rect = span.getBoundingClientRect();
      if (rect.top !== lineTop) {
        lineTop = rect.top;
        const lineDiv = document.createElement('div');
        lineDiv.className = className || '';
        lineDiv.style.display = 'flex';
        lineDiv.style.flexWrap = 'wrap';
        this.lines.push(lineDiv);
      }
      const lastLine = this.lines[this.lines.length - 1];
      lastLine.appendChild(span);
    });
    
    // Replace element content
    this.element.innerHTML = '';
    this.lines.forEach(line => this.element.appendChild(line));
  }

  public revert() {
    if (this.originalText) {
      this.element.innerHTML = this.originalText;
    }
  }
}

