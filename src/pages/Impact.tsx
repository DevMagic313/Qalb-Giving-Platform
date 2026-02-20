import Layout from '../components/layout/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Heart, Globe, Users } from "lucide-react";

const Impact = () => {
    return (
        <Layout>
            <div className="bg-islamic-cream py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4 text-islamic-charcoal">Our Global Impact</h1>
                        <p className="text-islamic-charcoal/80 max-w-3xl mx-auto">
                            Transparency and accountability are at the heart of our mission. See exactly how your Zakat and Sadaqah donations have transformed lives around the world.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        <Card className="text-center">
                            <CardContent className="pt-6">
                                <div className="bg-islamic-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Heart className="h-8 w-8 text-islamic-teal" />
                                </div>
                                <h3 className="text-3xl font-bold text-islamic-charcoal mb-2">$5.2M+</h3>
                                <p className="text-sm text-islamic-charcoal/70">Total Donations</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardContent className="pt-6">
                                <div className="bg-islamic-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Users className="h-8 w-8 text-islamic-gold" />
                                </div>
                                <h3 className="text-3xl font-bold text-islamic-charcoal mb-2">120K+</h3>
                                <p className="text-sm text-islamic-charcoal/70">Active Donors</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardContent className="pt-6">
                                <div className="bg-islamic-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Globe className="h-8 w-8 text-islamic-teal" />
                                </div>
                                <h3 className="text-3xl font-bold text-islamic-charcoal mb-2">24</h3>
                                <p className="text-sm text-islamic-charcoal/70">Countries Reached</p>
                            </CardContent>
                        </Card>
                        <Card className="text-center">
                            <CardContent className="pt-6">
                                <div className="bg-islamic-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <BarChart className="h-8 w-8 text-islamic-gold" />
                                </div>
                                <h3 className="text-3xl font-bold text-islamic-charcoal mb-2">850+</h3>
                                <p className="text-sm text-islamic-charcoal/70">Projects Completed</p>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold text-islamic-charcoal mb-6 font-playfair">2025 Impact Report</h2>
                        <div className="space-y-6">
                            {[
                                { title: "Clean Water Access", desc: "Provided clean drinking water to over 50,000 individuals across 15 villages.", tag: "Water" },
                                { title: "Educational Sponsorships", desc: "Funded full-year scholarships for 1,200 orphans and vulnerable children.", tag: "Education" },
                                { title: "Emergency Relief Response", desc: "Dispatched $1.5M in immediate aid within 48 hours of natural disasters.", tag: "Emergency" }
                            ].map((report, idx) => (
                                <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg border-gray-100 hover:border-islamic-teal/30 transition-colors">
                                    <div>
                                        <h4 className="font-semibold text-islamic-charcoal text-lg">{report.title}</h4>
                                        <p className="text-islamic-charcoal/70 text-sm mt-1">{report.desc}</p>
                                    </div>
                                    <Badge className="mt-4 md:mt-0 bg-islamic-teal/10 text-islamic-teal self-start">{report.tag}</Badge>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Impact;
