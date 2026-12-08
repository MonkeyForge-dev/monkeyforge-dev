export interface Inquiry {
  name: string;
  company: string;
  website: string;
  problem: string;
}

export function buildMailto(email: string, inquiry: Inquiry): string {
  const subject = encodeURIComponent('Website review · ' + (inquiry.company || inquiry.name));
  const body = encodeURIComponent(
    'Name: ' + inquiry.name + '\nBusiness: ' + inquiry.company +
    '\nWebsite: ' + inquiry.website + '\n\nProblem:\n' + inquiry.problem,
  );
  return 'mailto:' + email + '?subject=' + subject + '&body=' + body;
}
