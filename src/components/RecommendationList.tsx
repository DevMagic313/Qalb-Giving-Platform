
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Sparkles, ThumbsUp } from "lucide-react";
import { getRecommendations } from '../lib/groq';
import { UserProfile } from '../types/recommendation';
import { projects } from '../data/projectsData';
import { toast } from "sonner";
import { Link } from 'react-router-dom';

interface RecommendationListProps {
    userProfile: UserProfile;
}

const RecommendationList = ({ userProfile }: RecommendationListProps) => {
    const [isEnabled, setIsEnabled] = useState(false);

    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ['recommendations', userProfile],
        queryFn: () => getRecommendations(userProfile, projects),
        enabled: isEnabled,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

    const handleGetRecommendations = () => {
        setIsEnabled(true);
        refetch();
        toast.info("Asking AI for personalized recommendations...");
    };

    if (error) {
        return (
            <Card className="w-full border-red-200 bg-red-50">
                <CardContent className="pt-6 text-center text-red-600">
                    <p>Failed to load recommendations. Please check your API configuration.</p>
                    <Button variant="outline" onClick={() => refetch()} className="mt-4 border-red-200 hover:bg-red-100">
                        Try Again
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="w-full mb-12">
            <div className="flex flex-col items-center justify-center mb-8 text-center">
                <div className="bg-islamic-teal/10 p-3 rounded-full mb-4">
                    <Sparkles className="h-6 w-6 text-islamic-teal" />
                </div>
                <h2 className="text-2xl font-playfair font-bold text-islamic-charcoal mb-2">
                    Personalized For You
                </h2>
                <p className="text-islamic-charcoal/70 max-w-lg mb-6">
                    Our AI analyzes your impact history to suggest projects where your donation can make the most difference today.
                </p>

                {!isEnabled && (
                    <Button
                        onClick={handleGetRecommendations}
                        className="bg-islamic-teal hover:bg-islamic-teal/90 text-white gap-2"
                        size="lg"
                    >
                        <Sparkles className="h-4 w-4" />
                        Get AI Recommendations
                    </Button>
                )}
            </div>

            {isEnabled && isLoading && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <Card key={i} className="animate-pulse">
                            <CardHeader className="h-32 bg-gray-100 dark:bg-gray-800" />
                            <CardContent className="pt-4">
                                <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-3/4 mb-2" />
                                <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-1/2" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {isEnabled && data?.recommendations && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
                    {data.recommendations.map((rec, index) => {
                        // Find the actual project to get the image and ID
                        const project = projects.find(p => p.title === rec.project_name);

                        if (!project) return null;

                        return (
                            <Card key={index} className="overflow-hidden border-islamic-teal/20 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                <div className="h-40 overflow-hidden relative">
                                    <div className="absolute top-2 right-2 z-10">
                                        <Badge className="bg-white/90 text-islamic-teal hover:bg-white backdrop-blur-sm shadow-sm">
                                            <ThumbsUp className="h-3 w-3 mr-1" />
                                            {rec.score}% Match
                                        </Badge>
                                    </div>
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <CardHeader className="pb-2">
                                    <Link to={`/projects/${project.id}`}>
                                        <CardTitle className="text-lg hover:text-islamic-teal transition-colors line-clamp-1">
                                            {project.title}
                                        </CardTitle>
                                    </Link>
                                    <CardDescription className="text-xs font-medium text-islamic-gold">
                                        Why: {rec.description}
                                    </CardDescription>
                                </CardHeader>

                                <CardContent className="pb-4">
                                    <div className="bg-islamic-cream/50 p-3 rounded-lg border border-islamic-teal/10">
                                        <p className="text-xs text-center text-islamic-charcoal/80 mb-1">Suggested Donation</p>
                                        <p className="text-xl font-bold text-center text-islamic-teal">
                                            ${rec.suggested_donation || 50}
                                        </p>
                                    </div>
                                </CardContent>

                                <CardFooter>
                                    <Link to={`/projects/${project.id}`} className="w-full">
                                        <Button className="w-full bg-outline border-islamic-teal text-islamic-teal hover:bg-islamic-teal hover:text-white transition-colors">
                                            View Details
                                        </Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default RecommendationList;
