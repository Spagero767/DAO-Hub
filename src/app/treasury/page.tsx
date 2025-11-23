import { Header } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { transactions, treasuryAssets } from '@/lib/data';
import { ArrowDownLeft, ArrowUpRight, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ChartContainer, ChartTooltip, ChartTooltipContent, BarChart, Bar, XAxis, YAxis, CartesianGrid } from '@/components/ui/chart';
import React from 'react';

export default function TreasuryPage() {
    const totalBalanceUSD = treasuryAssets.reduce((sum, asset) => sum + asset.balanceUSD, 0);

    const chartData = [
      { month: "January", total: Math.floor(Math.random() * 5000) + 1000 },
      { month: "February", total: Math.floor(Math.random() * 5000) + 1000 },
      { month: "March", total: Math.floor(Math.random() * 5000) + 1000 },
      { month: "April", total: Math.floor(Math.random() * 5000) + 1000 },
      { month: "May", total: Math.floor(Math.random() * 5000) + 1000 },
      { month: "June", total: Math.floor(Math.random() * 5000) + 1000 },
    ];

    const chartConfig = {
      total: {
        label: "Total",
        color: "hsl(var(--primary))",
      },
    };

    return (
        <div className="flex flex-col w-full min-h-screen">
            <Header title="Treasury" />
            <main className="flex-1 p-6 space-y-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-sm font-medium text-muted-foreground">Total Treasury Value</CardTitle>
                            <p className="text-3xl font-bold">${totalBalanceUSD.toLocaleString('en-US')}</p>
                        </div>
                         <Button><PlusCircle className="w-4 h-4 mr-2" /> New Payment</Button>
                    </CardHeader>
                    <CardContent className="grid gap-6 md:grid-cols-3">
                        {treasuryAssets.map(asset => (
                             <div key={asset.symbol} className="flex items-center space-x-4 rounded-lg border p-4">
                                <asset.icon className="w-8 h-8 text-primary" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium">{asset.name}</p>
                                    <p className="text-xl font-semibold">{asset.balance.toLocaleString()} {asset.symbol}</p>
                                    <p className="text-xs text-muted-foreground">${asset.balanceUSD.toLocaleString('en-US')}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Treasury History</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                        <BarChart accessibilityLayer data={chartData}>
                          <CartesianGrid vertical={false} />
                          <XAxis
                            dataKey="month"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                            tickFormatter={(value) => value.slice(0, 3)}
                          />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Bar dataKey="total" fill="var(--color-total)" radius={4} />
                        </BarChart>
                      </ChartContainer>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Recent Transactions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Asset</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Details</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.map(tx => (
                                    <TableRow key={tx.id}>
                                        <TableCell>
                                            <div className={`flex items-center gap-2 ${tx.type === 'incoming' ? 'text-green-400' : 'text-red-400'}`}>
                                                {tx.type === 'incoming' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                                                <span className="capitalize">{tx.type}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="secondary">{tx.asset}</Badge>
                                        </TableCell>
                                        <TableCell className="font-medium">{tx.amount.toLocaleString()} {tx.asset}</TableCell>
                                        <TableCell className="text-muted-foreground">{tx.date}</TableCell>
                                        <TableCell>{tx.toFrom}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
