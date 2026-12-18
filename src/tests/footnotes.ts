/** Expected formatting of a footnote number in the body (14 pt) or in the note (11 pt). */
export const footnoteNumberProperties = (size: 28 | 22): readonly object[] => [
    { "w:rStyle": { _attr: { "w:val": "FootnoteReference" } } },
    { "w:noProof": {} },
    { "w:sz": { _attr: { "w:val": size } } },
    { "w:szCs": { _attr: { "w:val": size } } },
];

export const FOOTNOTE_NUMBER_XML =
    '<w:r><w:rPr><w:rStyle w:val="FootnoteReference"/><w:noProof/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr><w:footnoteRef/></w:r>';
