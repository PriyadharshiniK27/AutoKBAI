import { Conversation, KBArticle } from '../types';

export const mockConversations: Conversation[] = [
  {
    id: 'conv-1',
    source: 'chat',
    customerName: 'Alex Rivera',
    content: `Customer: Hi, I'm trying to reset my password but I'm not receiving the email.
Support: Hello Alex! I can help with that. Have you checked your spam folder?
Customer: Yes, nothing there. I've tried three times now.
Support: I see. It looks like there was a temporary block on your IP due to multiple attempts. I've cleared that now. Please try once more.
Customer: Okay, trying now... Got it! It just arrived. Thanks!
Support: Great! Is there anything else?
Customer: No, that's all. Thanks for the quick help.`,
    timestamp: '2024-03-20T10:30:00Z',
    status: 'completed',
  },
  {
    id: 'conv-2',
    source: 'email',
    customerName: 'Sarah Chen',
    content: `Subject: Payment failed but money deducted
Hi, I tried to upgrade to the Pro plan today. The transaction failed on your website with an error "CVD mismatch", but my bank shows the amount has been deducted. Can you check?
Support: Hi Sarah, I've checked our payment logs. The "CVD mismatch" means the security code entered didn't match the bank's records. The deduction you see is likely a "pending authorization" which will be automatically reversed by your bank within 3-5 business days since the transaction was declined on our end.
Customer: Oh, I see. So I should try again with the correct code?
Support: Yes, exactly. Ensure the billing address also matches your card statement.`,
    timestamp: '2024-03-20T11:45:00Z',
    status: 'completed',
  }
];

export const mockArticles: KBArticle[] = [
  {
    id: 'art-1',
    title: 'Password Reset Email Not Received',
    problemDescription: 'Users are not receiving the password reset email even after multiple attempts.',
    rootCause: 'Multiple rapid attempts can trigger an IP-based rate limit or temporary block in the authentication system.',
    solution: '1. Check spam folder first.\n2. If not found, wait 15 minutes for any temporary blocks to clear.\n3. Support can manually clear IP blocks if the user is still stuck.\n4. Request a new reset link after the block is cleared.',
    category: 'Account',
    tags: ['password', 'reset', 'email', 'login'],
    status: 'published',
    createdAt: '2024-03-19T09:00:00Z',
  },
  {
    id: 'art-2',
    title: 'Handling CVD Mismatch Payment Errors',
    problemDescription: 'Payment fails with "CVD mismatch" error, but users see a deduction in their bank account.',
    rootCause: 'The security code (CVV/CVD) entered does not match the bank records. The "deduction" is a temporary authorization hold.',
    solution: '1. Verify the CVV/CVD code on the back of your card.\n2. Ensure billing address matches card statement.\n3. Wait 3-5 business days for the bank to release the temporary authorization hold.\n4. Retry the transaction with correct details.',
    category: 'Payment',
    tags: ['payment', 'billing', 'error', 'cvv'],
    status: 'published',
    createdAt: '2024-03-18T14:20:00Z',
  }
];
