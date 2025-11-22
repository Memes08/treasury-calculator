import { motion } from "framer-motion";
import { GlassCard } from "@/components/glass-card";
import { Mail, DollarSign, Sparkles } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const accountCreatedTemplate = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Treasury Calculator</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background-color: #f5f7fa;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f7fa; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.1);">
          <tr>
            <td style="padding: 40px 40px 30px; text-align: center;">
              <div style="width: 64px; height: 64px; background: rgba(255,255,255,0.2); border-radius: 16px; display: inline-block; margin-bottom: 20px; padding: 16px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path><path d="M12 18V6"></path></svg>
              </div>
              <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: 700;">Welcome to Treasury Calculator</h1>
              <p style="margin: 10px 0 0; color: rgba(255,255,255,0.9); font-size: 16px;">Your account has been created successfully</p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #ffffff; padding: 40px;">
              <h2 style="margin: 0 0 20px; color: #1a202c; font-size: 24px; font-weight: 600;">Account Details</h2>
              <p style="margin: 0 0 24px; color: #4a5568; font-size: 16px; line-height: 1.6;">
                Hello <strong>John Doe</strong>,
              </p>
              <p style="margin: 0 0 24px; color: #4a5568; font-size: 16px; line-height: 1.6;">
                Your Treasury Calculator account is now active. Here are your credentials:
              </p>
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f7fafc; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 8px 0;">
                    <span style="color: #718096; font-size: 14px; display: block; margin-bottom: 4px;">Username</span>
                    <span style="color: #1a202c; font-size: 16px; font-weight: 600; font-family: monospace;">john.doe</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; border-top: 1px solid #e2e8f0;">
                    <span style="color: #718096; font-size: 14px; display: block; margin-bottom: 4px;">Temporary Password</span>
                    <span style="color: #1a202c; font-size: 16px; font-weight: 600; font-family: monospace;">TempPass123!</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; border-top: 1px solid #e2e8f0;">
                    <span style="color: #718096; font-size: 14px; display: block; margin-bottom: 4px;">Account Number</span>
                    <span style="color: #1a202c; font-size: 16px; font-weight: 600; font-family: monospace;">ACC001234</span>
                  </td>
                </tr>
              </table>
              <p style="margin: 0 0 24px; color: #e53e3e; font-size: 14px; background-color: #fff5f5; padding: 12px; border-radius: 8px; border-left: 4px solid #e53e3e;">
                <strong>Important:</strong> Please change your password after your first login for security purposes.
              </p>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="#" style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">Login to Your Account</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f7fafc; padding: 24px 40px; text-align: center;">
              <p style="margin: 0; color: #718096; font-size: 14px;">
                Need help? Contact us at <a href="mailto:support@treasury.com" style="color: #667eea; text-decoration: none;">support@treasury.com</a>
              </p>
              <p style="margin: 12px 0 0; color: #a0aec0; font-size: 12px;">
                © 2024 Treasury Calculator. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

const monthlyInterestTemplate = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Monthly Interest Statement</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background-color: #f5f7fa;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f7fa; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background: linear-gradient(135deg, #48bb78 0%, #38a169 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.1);">
          <tr>
            <td style="padding: 40px 40px 30px; text-align: center;">
              <div style="width: 64px; height: 64px; background: rgba(255,255,255,0.2); border-radius: 16px; display: inline-block; margin-bottom: 20px; padding: 16px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              </div>
              <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: 700;">Monthly Interest Credit</h1>
              <p style="margin: 10px 0 0; color: rgba(255,255,255,0.9); font-size: 16px;">January 2024</p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #ffffff; padding: 40px;">
              <h2 style="margin: 0 0 20px; color: #1a202c; font-size: 24px; font-weight: 600;">Interest Summary</h2>
              <p style="margin: 0 0 24px; color: #4a5568; font-size: 16px; line-height: 1.6;">
                Hello <strong>John Doe</strong>,
              </p>
              <p style="margin: 0 0 24px; color: #4a5568; font-size: 16px; line-height: 1.6;">
                Your monthly interest has been calculated and credited to your account.
              </p>
              <table width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%); border-radius: 12px; padding: 24px; margin-bottom: 24px;">
                <tr>
                  <td style="text-align: center; padding-bottom: 16px;">
                    <span style="color: #718096; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">Total Interest Earned</span>
                    <div style="color: #48bb78; font-size: 48px; font-weight: 700; margin: 8px 0;">$375.50</div>
                  </td>
                </tr>
              </table>
              <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;">
                    <span style="color: #718096; font-size: 14px;">Gross Interest</span>
                  </td>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; text-align: right;">
                    <span style="color: #1a202c; font-size: 16px; font-weight: 600; font-family: monospace;">$375.50</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;">
                    <span style="color: #718096; font-size: 14px;">Tax Deducted (10%)</span>
                  </td>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; text-align: right;">
                    <span style="color: #e53e3e; font-size: 16px; font-weight: 600; font-family: monospace;">-$37.55</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 2px solid #1a202c;">
                    <span style="color: #1a202c; font-size: 16px; font-weight: 600;">Net Amount Credited</span>
                  </td>
                  <td style="padding: 12px 0; border-bottom: 2px solid #1a202c; text-align: right;">
                    <span style="color: #48bb78; font-size: 18px; font-weight: 700; font-family: monospace;">$337.95</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 0;">
                    <span style="color: #1a202c; font-size: 16px; font-weight: 600;">New Account Balance</span>
                  </td>
                  <td style="padding: 12px 0; text-align: right;">
                    <span style="color: #1a202c; font-size: 18px; font-weight: 700; font-family: monospace;">$25,337.95</span>
                  </td>
                </tr>
              </table>
              <div style="background-color: #ebf8ff; border-left: 4px solid #3182ce; padding: 16px; border-radius: 8px; margin-bottom: 24px;">
                <p style="margin: 0; color: #2c5282; font-size: 14px; line-height: 1.6;">
                  <strong>Note:</strong> This amount has been automatically credited to your account on January 31, 2024.
                </p>
              </div>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="#" style="display: inline-block; background: linear-gradient(135deg, #48bb78 0%, #38a169 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">View Detailed Statement</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f7fafc; padding: 24px 40px; text-align: center;">
              <p style="margin: 0; color: #718096; font-size: 14px;">
                Questions? Contact us at <a href="mailto:support@treasury.com" style="color: #48bb78; text-decoration: none;">support@treasury.com</a>
              </p>
              <p style="margin: 12px 0 0; color: #a0aec0; font-size: 12px;">
                © 2024 Treasury Calculator. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

export default function EmailTemplates() {
  return (
    <div className="p-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 rounded-xl bg-primary/10">
            <Mail className="h-7 w-7 text-primary" data-testid="icon-mail" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Email Templates Preview</h2>
            <p className="text-sm text-muted-foreground">Beautiful, responsive email templates for your users</p>
          </div>
        </div>

        <Tabs defaultValue="account-created" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 bg-muted/20 p-1">
            <TabsTrigger 
              value="account-created" 
              data-testid="tab-account-created"
              className="data-[state=active]:bg-background data-[state=active]:shadow-sm"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Account Created
            </TabsTrigger>
            <TabsTrigger 
              value="monthly-interest" 
              data-testid="tab-monthly-interest"
              className="data-[state=active]:bg-background data-[state=active]:shadow-sm"
            >
              <DollarSign className="h-4 w-4 mr-2" />
              Monthly Interest
            </TabsTrigger>
          </TabsList>

          <TabsContent value="account-created">
            <GlassCard gradient>
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-lg font-semibold">Welcome Email Template</h3>
                  <Badge variant="secondary">Responsive HTML</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Sent when a new account is created with username and temporary password.
                </p>
                <div className="border border-border rounded-xl overflow-hidden shadow-xl" data-testid="preview-account-created">
                  <iframe
                    srcDoc={accountCreatedTemplate}
                    className="w-full h-[600px] bg-white"
                    title="Account Created Email"
                    data-testid="iframe-account-created"
                  />
                </div>
              </div>
            </GlassCard>
          </TabsContent>

          <TabsContent value="monthly-interest">
            <GlassCard gradient>
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-lg font-semibold">Monthly Interest Statement</h3>
                  <Badge variant="secondary">Responsive HTML</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Sent at month-end with interest earned, tax deducted, and new balance.
                </p>
                <div className="border border-border rounded-xl overflow-hidden shadow-xl" data-testid="preview-monthly-interest">
                  <iframe
                    srcDoc={monthlyInterestTemplate}
                    className="w-full h-[600px] bg-white"
                    title="Monthly Interest Email"
                    data-testid="iframe-monthly-interest"
                  />
                </div>
              </div>
            </GlassCard>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
