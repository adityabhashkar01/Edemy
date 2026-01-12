import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Mic } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { serverURL } from "../App";
import start from "../assets/start.mp3";

const SearchWithAI = () => {
  const navigate = useNavigate();
  const startSound = new Audio(start);
  const [input, setInput] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [listening, setListening] = useState(false);
  const [keywords, setKeywords] = useState([]);

  // Text-to-Speech function
  function speak(message) {
    let speech = new SpeechSynthesisUtterance(message);
    window.speechSynthesis.speak(speech);
  }

  // Speech Recognition setup
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const recognition = new SpeechRecognition();

  if (!recognition) {
    toast.error("Speech Recognition is not supported in this browser.");
  }

  // Handle voice search
  const handleSearchVoice = async () => {
    if (!recognition) return;
    setListening(true);
    recognition.start();
    startSound.play();
    recognition.onresult = async (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      await handleRecommendation(transcript);
    };
  };

  // Handle AI-based course recommendation
  const handleRecommendation = async (query) => {
    try {
      const response = await axios.post(
        `${serverURL}/api/course/search-ai`,
        { query: query },
        { withCredentials: true }
      );

      console.log(response.data);
      setRecommendations(response.data);
      setListening(false);

      // Extract course titles as keywords
      if (response.data.length > 0) {
        const courseTitles = response.data.map((course) => course.title);
        setKeywords(courseTitles);
        speak("These are the top course founded for you");
      } else {
        setKeywords([]);
        speak("No courses found");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-start mb-4 gap-5">
          <Button
            variant="ghost"
            className="cursor-pointer flex items-center gap-2"
            onClick={() => navigate("/")}
          >
            <i className="fa-solid fa-arrow-left pt-1 "></i>
            <p className="text-xl">Back</p>
          </Button>
        </div>
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            AI-Powered Course Search
          </h1>
          <p className="text-gray-600 text-lg">
            Find the best courses for your needs with our smart AI search.
          </p>
        </div>

        <div className="mb-8">
          <div className="bg-white rounded-full shadow-lg p-2 flex items-center gap-2 max-w-3xl mx-auto">
            <Input
              type="text"
              placeholder="Search with AI"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-lg"
            />

            {input && (
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-purple-100 hover:bg-purple-200"
                onClick={() => handleRecommendation(input)}
              >
                <i className="fa-brands fa-searchengin text-purple-500"></i>
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={handleSearchVoice}
            >
              <Mic className="h-5 w-5 text-gray-600" />
            </Button>
          </div>
        </div>

        {keywords.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-gray-700 font-medium">
                Keywords Identified:
              </span>
              {keywords.map((keyword, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-gray-200 text-gray-700 hover:bg-gray-300 text-sm px-4 py-1"
                >
                  {keyword}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {recommendations.length > 0 ? (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Top Results:
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {recommendations.map((course) => (
                <Card
                  key={course._id}
                  className="border-0 shadow-md hover:shadow-2xl hover:scale-105 hover:border-purple-300 transition-all duration-300 overflow-hidden cursor-pointer group"
                  onClick={() => navigate(`/view-course/${course._id}`)}
                >
                  <div className="h-full w-full overflow-hidden bg-gray-200 rounded">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover "
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{course.title}</CardTitle>
                    <CardDescription className="text-gray-600">
                      {course.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="secondary" className="bg-gray-100">
                      {course.category}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 text-center flex items-center justify-center gap-2 text-gray-600">
              <div className="flex items-center gap-1">
                <span>Advanced Search by</span>
                <span className="font-semibold">
                  <span className="text-blue-500">G</span>
                  <span className="text-red-500">o</span>
                  <span className="text-yellow-500">o</span>
                  <span className="text-blue-500">g</span>
                  <span className="text-green-500">l</span>
                  <span className="text-red-500">e</span>
                </span>
                <span>Gemini</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-600">
            {listening
              ? "Listening..."
              : "No recommendations yet. Try searching for a course!"}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchWithAI;
