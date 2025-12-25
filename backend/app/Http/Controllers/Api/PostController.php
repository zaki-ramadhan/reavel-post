<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Exception;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Http\Request;
use App\Http\Resources\PostResource;

class PostController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $posts = Post::all();

            return response()->json([
                "success" => true,
                "data" => PostResource::collection($posts),
                "message" => "Data Fetched Successfully!"
            ], 200);
        } catch (Exception $err) {
            return response()->json([
                "success" => false,
                "data" => null,
                "message" => "Failed to Fetch Data"
            ], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:50',
            'author' => 'required|string|max:50',
            'content' => 'required|string|max:255',
        ]);

        // $post = Post::create([
        //     'title'   => $request->title,
        //     'author'  => $request->author,
        //     'content' => $request->input('content'), // different way to write, because there is similiar vuilt-in variable 'content'
        // ]);

        $post = Post::create($request->only(['title', 'author', 'content']));

        return response()->json([
            'success' => true,
            'data'    => new PostResource($post),
            'message' => 'Posts Data Sent Successfully',
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $post = Post::findOrFail($id);

            return response()->json([
                "success" => true,
                "data" => new PostResource($post),
                "message" => "Post Found Successfully"
            ], 200);

            // 404 - Not Found
        } catch (ModelNotFoundException $err) {
            return response()->json([
                "success" => false,
                "data" => null,
                "message" => "Post Not Found"
            ], 404);

            // 500 - Internal Sever Error
        } catch (Exception $err) {
            return response()->json([
                "success" => false,
                "data" => null,
                "message" => "An unexpected error occurredd"
            ], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        try {
            $post = Post::findOrFail($id);

            $request->validate([
                'title' => 'sometimes|string|max:50', // 'sometimes' means the input will be check if the data was changed or will sent as an updated data
                'author' => 'sometimes|string|max:50',
                'content' => 'sometimes|string|max:255'
            ]);

            $post->update($request->only(['title', 'author', 'content']));

            return response()->json([
                "success" => true,
                "data" => new PostResource($post),
                "message" => "Post Updated Successfully"
            ], 200);
        } catch (ModelNotFoundException $err) {
            return response()->json([
                "success" => false,
                "data" => null,
                "message" => "Updated Data Failed"
            ], 404);
        } catch (Exception $err) {
            return response()->json([
                "success" => false,
                "data" => null,
                "message" => "An unexpected error occurred"
            ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
